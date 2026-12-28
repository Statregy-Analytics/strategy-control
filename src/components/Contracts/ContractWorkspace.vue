<template>
  <div class="contract-workspace" :class="{ 'contract-workspace--open': !editing }">
    <contract-request-banner
      v-if="requestContext"
      :context="requestContext"
      @open="$emit('request', $event)"
    />
    <header class="contract-heading">
      <div class="contract-heading__bar">
        <div class="contract-heading__identity">
          <q-btn
            flat
            dense
            no-caps
            :disable="busy"
            aria-label="Voltar para contratos"
            @click="cancel"
            ><img src="/icons/contracts/back.svg" alt="" /><span v-if="!editing"
              >Voltar para contratos</span
            ></q-btn
          >
          <span v-if="!editing" class="contract-title-icon"
            ><img src="/icons/contracts/ct04-basic.svg" alt=""
          /></span>
          <div :class="{ 'contract-title-line': !editing }">
            <h1>
              {{
                editing
                  ? draft
                    ? 'Novo Contrato'
                    : 'Editar Contrato'
                  : detail.state.data?.name || 'Contrato'
              }}
            </h1>
            <p v-if="editing">
              Preencha os dados para registrar um novo contrato ou editar seus dados.
            </p>
            <p v-else class="contract-header-meta">
              <q-badge
                outline
                class="contract-status"
                :class="
                  'contract-status--' +
                  (detail.state.data?.businessStatus?.code || '').toLowerCase()
                "
                >{{
                  detail.state.data?.businessStatus?.name ||
                  financeLabel(detail.state.data?.registrationStatus)
                }}</q-badge
              >
              <span
                ><img src="/icons/contracts/clock.svg" alt="" />Atualizado
                {{
                  detail.state.data?.updatedAtUtc
                    ? new Date(detail.state.data.updatedAtUtc).toLocaleString('pt-BR')
                    : '—'
                }}</span
              >
            </p>
          </div>
        </div>
        <div class="contract-heading__actions" v-if="editing">
          <q-btn outline no-caps label="Cancelar" :disable="busy" @click="cancel" /><q-btn
            v-if="draft"
            outline
            no-caps
            label="Salvar Rascunho"
            :disable="Boolean(presetBusy)"
            :loading="busy"
            @click="requestSave(false)"
          /><q-btn
            outline
            no-caps
            :label="draft ? 'Criar Contrato' : 'Salvar Alterações'"
            :loading="busy"
            :disable="Boolean(presetBusy) || (!draft && !dirty)"
            @click="requestSave(draft)"
          />
        </div>
        <q-btn
          v-else
          outline
          no-caps
          label="Editar Contrato"
          :disable="detail.state.loading || !detail.state.data"
          @click="beginEdit"
          ><img class="contract-edit-icon" src="/icons/contracts/edit.svg" alt=""
        /></q-btn>
      </div>
      <div v-if="!editing && detail.state.data" class="contract-metrics">
        <div v-for="metric in headerMetrics" :key="metric.label">
          <img :src="'/icons/contracts/' + metric.icon + '.svg'" alt="" /><span>{{
            metric.label
          }}</span
          ><strong :class="{ 'contract-currency-badge': metric.label === 'Moeda Firmada' }">{{
            metric.value
          }}</strong
          ><small v-if="metric.caption">{{ metric.caption }}</small>
        </div>
      </div>
    </header>
    <main class="contract-main">
      <div
        v-if="validationAttempt && pendingFields.length"
        class="contract-pending"
        :class="`contract-pending--${validationAttempt}`"
        role="alert"
      >
        <strong>{{
          validationAttempt === 'negative'
            ? 'Não foi possível criar o contrato'
            : `Rascunho com ${pendingFields.length} ${pendingFields.length === 1 ? 'pendência' : 'pendências'}`
        }}</strong>
        <p>
          {{
            validationAttempt === 'negative'
              ? 'Corrija os pontos abaixo e clique em Criar Contrato de novo.'
              : 'O rascunho pode ser salvo assim. Para criar o contrato, ainda falta:'
          }}
        </p>
        <ul>
          <li v-for="issue in pendingFields" :key="issue.field">
            <b>{{ issue.card }}{{ issue.label ? ' › ' + issue.label : '' }}:</b> {{ issue.message }}
          </li>
        </ul>
        <footer v-if="validationAttempt === 'warning' && draftWarning">
          <q-btn
            outline
            no-caps
            label="Continuar Preenchendo"
            @click="draftWarning = false"
          /><q-btn
            outline
            no-caps
            label="Salvar Rascunho Mesmo Assim"
            :loading="busy"
            @click="requestSave(false, true)"
          />
        </footer>
      </div>
      <q-banner v-if="error" class="contract-error" role="alert">{{ error }}</q-banner
      ><resource-state :state="detail.state" @retry="loadDetail">
        <div v-if="editing" class="contract-create-grid" :inert="busy || undefined">
          <div class="contract-fields">
            <contract-panel
              title="Informações Básicas"
              :issues="cardIssues('Informações Básicas')"
              :tone="validationAttempt || 'negative'"
              icon="ct04-basic"
              ><label-form text-label="Nome do Contrato"
                ><q-input
                  v-model="form.name"
                  :error="Boolean(fieldIssue('name'))"
                  :error-message="fieldIssue('name')"
                  outlined
                  dense
                  placeholder="Ex: Contrato Expansão Patrimonial 2026-Q1 5 anos"
                  aria-label="Nome do Contrato" /></label-form
            ></contract-panel>
            <contract-panel
              title="Vigência e Prazos"
              :issues="cardIssues('Vigência e Prazos')"
              :tone="validationAttempt || 'negative'"
              icon="calendar"
              ><div class="contract-row">
                <label-form text-label="Prazo do Contrato"
                  ><div class="contract-term">
                    <q-input
                      v-model.number="termValue"
                      :error="Boolean(fieldIssue('term'))"
                      :error-message="fieldIssue('term')"
                      type="number"
                      min="1"
                      :max="termOptions.find((o) => o.value === termUnit)?.max"
                      outlined
                      dense
                      aria-label="Prazo do Contrato"
                    /><glass-select
                      v-model="termUnit"
                      :options="termOptions"
                      aria-label="Unidade do prazo"
                    /></div></label-form
                ><label-form text-label="Início do Contrato"
                  ><q-input
                    v-model="form.startDate"
                    :error="Boolean(fieldIssue('startDate'))"
                    :error-message="fieldIssue('startDate')"
                    type="date"
                    outlined
                    dense
                    :disable="!draft"
                    aria-label="Início do Contrato"
                /></label-form>
              </div>
              <div class="contract-end">
                <span class="contract-end__clock"
                  ><img src="/icons/contracts/clock.svg" alt=""
                /></span>
                <div>
                  <small>Previsão de Término</small><strong>{{ dateLabel(expectedEnd) }}</strong>
                </div>
                <span>Calculado automaticamente com base no prazo selecionado.</span>
              </div></contract-panel
            >
            <contract-panel
              title="Financeiro e Moeda"
              :issues="cardIssues('Financeiro e Moeda')"
              :tone="validationAttempt || 'negative'"
              :icon="walletOrigin ? 'wallet-capital/1484-71525-imgCoins' : 'coins'"
              ><resource-state :state="catalog.state" @retry="loadCatalog"
                ><div class="contract-row">
                  <label-form text-label="Moeda Firmada"
                    ><currency-select
                      v-model="form.currencyId"
                      :error="Boolean(fieldIssue('currencyId'))"
                      :error-message="fieldIssue('currencyId')"
                      :use-catalog="true"
                      detailed
                      :customer-id="form.clientAllocations[0]?.clientId"
                      :current="currentCurrency"
                      :disable="!draft || (walletOrigin && form.clientAllocations.length > 0)"
                      @currency-code="setCurrencyCode" /></label-form
                  ><label-form text-label="Capital Inicial Contratual"
                    ><q-input
                      v-if="walletOrigin"
                      :model-value="money(form.initialContractualCapital, currencyCode)"
                      outlined
                      dense
                      readonly
                      aria-label="Capital Inicial Contratual"
                    />
                    <money-input
                      v-else
                      v-model="form.initialContractualCapital"
                      :error="Boolean(fieldIssue('initialContractualCapital'))"
                      :error-message="fieldIssue('initialContractualCapital')"
                      :currency="currencyCode"
                      outlined
                      dense
                      :disable="!draft"
                      aria-label="Capital Inicial Contratual"
                    /><small>{{
                      walletOrigin
                        ? 'Calculado: soma dos aportes dos clientes vinculados'
                        : 'Distribuído entre os clientes vinculados, em valor ou em percentual.'
                    }}</small></label-form
                  >
                </div>
                <label-form text-label="Origem do Capital Inicial" class="contract-spacing"
                  ><div class="contract-origins">
                    <label v-for="origin in catalog.state.data?.origins || []" :key="origin.id"
                      ><q-radio
                        color="white"
                        v-model="form.initialCapitalOriginId"
                        :error="Boolean(fieldIssue('initialCapitalOriginId'))"
                        :error-message="fieldIssue('initialCapitalOriginId')"
                        :val="origin.id"
                        :disable="!draft"
                        :label="
                          origin.code === 'CONTRACT_VALUE'
                            ? 'Atribuir valor do contrato ao cliente/clientes'
                            : origin.code === 'CLIENT_WALLET'
                              ? 'Formar capital a partir de carteira do cliente'
                              : origin.name
                        "
                      /><small>{{
                        origin.code === 'CONTRACT_VALUE'
                          ? 'O admin digita o capital do contrato e quanto é de cada cliente, em valor ou em percentual. Esse capital não sai de nenhuma carteira: fica só no contrato.'
                          : origin.code === 'CLIENT_WALLET'
                            ? 'O capital é a soma do que cada cliente coloca da Carteira Strategy ou da Carteira de Depósito dele, em uma ou mais moedas. Moeda diferente da firmada é convertida pela última PTAX de venda.'
                            : origin.description
                      }}</small></label
                    >
                  </div></label-form
                >
                <label-form text-label="Capital Consolidado Inicial" class="contract-spacing"
                  ><q-input
                    :model-value="
                      draft && ['CONTRACT_VALUE', 'CLIENT_WALLET'].includes(selectedOrigin?.code)
                        ? money(form.initialContractualCapital, currencyCode)
                        : money(detail.state.data?.initialConsolidatedCapital, currencyCode)
                    "
                    outlined
                    dense
                    readonly
                    aria-label="Capital Consolidado Inicial"
                  /><small v-if="selectedOrigin?.code === 'CONTRACT_VALUE'"
                    >Igual ao capital inicial contratual</small
                  ><small v-else-if="walletOrigin"
                    >Soma dos aportes, já convertidos para a moeda firmada</small
                  ></label-form
                >
                <label-form text-label="Observação Financeira" class="contract-spacing"
                  ><q-input
                    v-model="form.financialNotes"
                    :error="Boolean(fieldIssue('financialNotes'))"
                    :error-message="fieldIssue('financialNotes')"
                    outlined
                    dense
                    type="textarea"
                    rows="3"
                    placeholder="Informações adicionais sobre o contrato..."
                    aria-label="Observação Financeira"
                /></label-form>
                <p v-if="walletOrigin" class="contract-audit-note">
                  <information-icon />A moeda firmada define a moeda oficial do contrato e a base da
                  performance. Valores de carteiras em outras moedas são convertidos pela última
                  PTAX de venda do Banco Central; o aporte registra a moeda e o valor de origem, a
                  cotação e o valor convertido.
                </p></resource-state
              ></contract-panel
            >
            <contract-panel
              title="Motor Principal"
              :issues="cardIssues('Motor Principal')"
              :tone="validationAttempt || 'negative'"
              icon="engine"
              ><resource-state :state="catalog.state" @retry="loadCatalog"
                ><div class="contract-row">
                  <label-form text-label="Motor Principal"
                    ><glass-select
                      v-model="form.primaryEngineId"
                      :error="Boolean(fieldIssue('primaryEngineId'))"
                      :error-message="fieldIssue('primaryEngineId')"
                      :options="catalog.state.data?.engines || []"
                      option-value="id"
                      option-label="name"
                      :disable="!draft"
                      aria-label="Motor Principal" /></label-form
                  ><label-form text-label="Índice do Motor na Conexão"
                    ><q-input
                      :model-value="
                        primaryConnection?.indexAtConnection == null
                          ? ''
                          : Number(primaryConnection.indexAtConnection).toLocaleString('pt-BR', {
                              maximumFractionDigits: 8,
                            })
                      "
                      outlined
                      dense
                      disable
                      placeholder="Indisponível"
                      aria-label="Índice do Motor na Conexão"
                  /></label-form>
                </div>
                <label-form text-label="Data e Hora de Conexão ao Motor" class="contract-spacing"
                  ><q-input
                    :model-value="connectionDate"
                    outlined
                    dense
                    disable
                    placeholder="Indisponível"
                    aria-label="Data e Hora de Conexão ao Motor" /></label-form></resource-state
            ></contract-panel>
            <contract-panel
              title="Status Inicial"
              :issues="cardIssues('Status Inicial')"
              :tone="validationAttempt || 'negative'"
              icon="status"
              ><label-form text-label="Status Inicial do Contrato"
                ><glass-select
                  v-model="form.initialContractStatusId"
                  :error="Boolean(fieldIssue('initialContractStatusId'))"
                  :error-message="fieldIssue('initialContractStatusId')"
                  :options="catalog.state.data?.statuses || []"
                  option-value="id"
                  option-label="name"
                  placeholder="Rascunho"
                  aria-label="Status Inicial do Contrato" /></label-form
            ></contract-panel>
            <contract-panel
              v-if="draft"
              title="Universo de Ativos do Contrato"
              :issues="cardIssues('Universo de Ativos do Contrato')"
              :tone="validationAttempt || 'negative'"
              icon="assets"
              caption="Ativos, bolsas e moedas elegíveis dentro da política do contrato."
              ><template #actions><span class="contract-optional">Opcional</span></template>
              <p class="contract-note">
                Esta lista representa o universo permitido de negociação do contrato.
              </p>
              <contract-market-sets
                :state="presets.state"
                :regions="regions.state"
                :create-set="createMarketSet"
                :busy="presetBusy"
                @retry="loadPresets"
                @retry-regions="loadRegions"
                @created="loadPresets"
                @use="usePreset"
              />
              <div class="contract-toolbar">
                <q-btn
                  outline
                  no-caps
                  label="Adicionar Ativo"
                  :disable="!draft"
                  @click="openAsset()"
                  ><img src="/icons/contracts/plus.svg" alt="" /></q-btn
                ><q-btn outline no-caps label="Importar Excel" disable
                  ><img src="/icons/contracts/import.svg" alt="" /><q-tooltip
                    >Importação não disponível nesta integração.</q-tooltip
                  ></q-btn
                ><q-btn outline no-caps label="Importar PDF" disable
                  ><img src="/icons/contracts/import.svg" alt="" /></q-btn
                ><q-btn flat no-caps label="Baixar modelo Excel" disable
                  ><img src="/icons/contracts/download.svg" alt=""
                /></q-btn>
              </div>
              <div v-if="!stagedAssets.length" class="contract-empty">
                Nenhum ativo elegível cadastrado para este contrato.
              </div>
              <div
                v-for="asset in stagedAssets"
                :key="asset.assetId || asset.id"
                class="contract-asset-line"
              >
                <span
                  >{{ asset.ticker }} · {{ asset.name
                  }}<template v-if="asset.assetType === 'Crypto'">
                    &middot; {{ contractAssetVenue(asset) }}</template
                  ></span
                ><q-btn
                  flat
                  round
                  dense
                  icon="close"
                  aria-label="Remover ativo"
                  :disable="!draft"
                  @click="removeStagedAsset(asset)"
                />
              </div>
              <h3>Composição Estratégica</h3>
              <p>Defina a distribuição estratégica do contrato por tipo de operação.</p>
              <contract-composition
                v-model="form.strategicComposition"
                :error="Boolean(fieldIssue('strategicComposition'))"
                :error-message="fieldIssue('strategicComposition')"
              />
            </contract-panel>
            <contract-panel v-else title="Ativos do Contrato" icon="assets"
              ><contract-assets
                v-model:composition="form.strategicComposition"
                :state="assets.state"
                editing
                :busy="busy"
                @retry="loadAssets"
                @add="openAsset()"
                @edit="openAsset"
                @remove="unlinkAsset"
            /></contract-panel>
            <contract-panel
              title="Documentos do Contrato"
              caption="Repositório de arquivos digitais do contrato"
              ><template #actions><span class="contract-optional">Opcional</span></template>
              <contract-file-manager
                ref="fileManager"
                :contract-id="id || ''"
                @staged="stagedDocumentCount = $event"
                @loaded="stagedDocumentCount = $event || 0"
                upload-slots
                :stage-before-save="draft"
                @changed="loadHistory"
              />
            </contract-panel>
            <contract-panel v-if="!draft" title="Dívidas Vinculadas ao Contrato" icon="debt"
              ><debt-registry
                :contract-id="id"
                @changed="loadDebts"
                :state="debts.state"
                :participants="detail.state.data?.participants || []"
                :currency="currencyCode"
                editing
                @retry="loadDebts"
            /></contract-panel>
            <p class="contract-audit-note">
              <information-icon />A criação do contrato registra os vínculos e alterações no
              histórico de auditoria.
            </p>
          </div>
          <aside class="contract-side">
            <contract-panel
              title="Clientes Vinculados"
              :issues="cardIssues('Clientes Vinculados')"
              :tone="validationAttempt || 'negative'"
              :icon="walletOrigin ? 'wallet-capital/2325-797-imgUsers' : 'distribution/users'"
              ><template #actions
                ><span class="contract-optional">{{
                  form.clientAllocations.length + (pendingRequest ? 1 : 0)
                }}</span></template
              >
              <contract-request-client
                v-if="pendingRequest"
                :context="requestContext"
                :capital="form.initialContractualCapital"
                :currency="currencyCode"
                :show-footer="!form.clientAllocations.length"
                :currency-selected="!!form.currencyId"
                @configure="configureRequest"
                @add="clientOpen = true" />
              <contract-assigned-clients
                v-if="
                  ['CONTRACT_VALUE', 'CLIENT_WALLET'].includes(selectedOrigin?.code) &&
                  (!pendingRequest || form.clientAllocations.length)
                "
                :request-context="requestContext"
                :wallet-mode="walletOrigin"
                :allow-add="!walletOrigin || !!form.currencyId"
                @remove="removeClient"
                :allocations="form.clientAllocations"
                :capital="form.initialContractualCapital"
                :currency="currencyCode"
                @add="clientOpen = true" />
              <template
                v-if="
                  !pendingRequest &&
                  !['CONTRACT_VALUE', 'CLIENT_WALLET'].includes(selectedOrigin?.code)
                "
              >
                <div v-if="!form.clientAllocations.length" class="contract-empty">
                  <img src="/icons/contracts/users-empty.svg" alt="" />
                  <p>Nenhum cliente vinculado. Adicione pelo menos um.</p>
                </div>
                <div
                  v-for="p in form.clientAllocations"
                  :key="p.clientId"
                  class="contract-client-line"
                >
                  <strong>{{ p.displayName || participantName(p.clientId) }}</strong
                  ><q-btn
                    flat
                    round
                    dense
                    icon="close"
                    aria-label="Remover cliente"
                    :disable="!draft"
                    @click="removeClient(p.clientId)"
                  />
                </div>
                <q-btn
                  outline
                  no-caps
                  label="Adicionar Cliente"
                  class="full-width"
                  :disable="!draft"
                  @click="clientOpen = true" /></template
            ></contract-panel>
            <contract-panel title="Resumo do Contrato" icon="summary"
              ><dl class="contract-summary">
                <div
                  v-for="(group, index) in summaryGroups"
                  :key="index"
                  class="contract-summary__group"
                >
                  <div v-for="item in group" :key="item.label">
                    <dt>{{ item.label }}</dt>
                    <dd>
                      <span :class="{ 'contract-status': item.label === 'Status Inicial' }">{{
                        item.value
                      }}</span>
                    </dd>
                  </div>
                </div>
              </dl></contract-panel
            >
          </aside>
        </div>
        <div v-else class="contract-open-sections">
          <h2 class="contract-operational-title">
            <img src="/icons/contracts/ct21-trending-up.svg" alt="" />Resumo Operacional
          </h2>
          <contract-panel
            title="Clientes Vinculados"
            :issues="cardIssues('Clientes Vinculados')"
            :tone="validationAttempt || 'negative'"
            icon="users"
            :collapsed="participantsCollapsed"
            ><template #title-suffix
              ><span class="contract-optional">{{
                detail.state.data?.participants?.length || 0
              }}</span></template
            >
            <template #actions
              ><div class="contract-participant-toolbar">
                <div
                  class="contract-view-toggle"
                  role="group"
                  aria-label="Visualização de participantes"
                >
                  <button
                    v-for="layout in ['list', 'cards']"
                    :key="layout"
                    :aria-label="
                      layout === 'list' ? 'Lista de participantes' : 'Cards de participantes'
                    "
                    :aria-pressed="participantLayout === layout"
                    @click="participantLayout = layout"
                  >
                    <img
                      :src="'/icons/layout-' + (layout === 'list' ? 'list' : 'grid') + '.svg'"
                      alt=""
                    />
                  </button>
                </div>
                <q-btn
                  outline
                  no-caps
                  label="Adicionar"
                  icon="img:/icons/contracts/plus.svg"
                  :disable="busy || !canAddContractParticipant(detail.state.data)"
                  @click="clientOpen = true"
                />
                <q-btn
                  flat
                  round
                  dense
                  :icon="participantsCollapsed ? 'expand_more' : 'expand_less'"
                  :aria-label="participantsCollapsed ? 'Expandir clientes' : 'Recolher clientes'"
                  :aria-expanded="!participantsCollapsed"
                  @click="participantsCollapsed = !participantsCollapsed"
                /></div
            ></template>
            <div v-if="!detail.state.data?.participants?.length" class="contract-empty">
              Nenhum cliente vinculado.
            </div>
            <q-table
              v-if="participantLayout === 'list' && detail.state.data?.participants?.length"
              class="contract-participant-table"
              dark
              flat
              dense
              :rows="detail.state.data.participants"
              :columns="participantColumns"
              row-key="clientId"
              hide-pagination
              :pagination="{ rowsPerPage: 0 }"
            >
              <template #body-cell-client="scope"
                ><q-td :props="scope"
                  ><div class="contract-participant-identity">
                    <img
                      :src="
                        ['PJ', 'Organization'].includes(scope.row.personType)
                          ? '/icons/contracts/ct08-building2.svg'
                          : '/icons/contracts/ct08-user.svg'
                      "
                      alt=""
                    />
                    <div>
                      <strong>{{ scope.row.displayName }}</strong
                      ><small>{{
                        ['PJ', 'Organization'].includes(scope.row.personType)
                          ? 'PJ'
                          : ['PF', 'Person'].includes(scope.row.personType)
                            ? 'PF'
                            : '—'
                      }}</small>
                    </div>
                  </div></q-td
                ></template
              >
              <template #body-cell-status="scope"
                ><q-td :props="scope"
                  ><span
                    class="contract-status"
                    :class="'contract-status--' + (scope.row.clientStatus || '').toLowerCase()"
                    >{{ scope.value }}</span
                  ></q-td
                ></template
              >
              <template #body-cell-actions="scope"
                ><q-td :props="scope"
                  ><div class="contract-participant-actions">
                    <q-btn
                      outline
                      dense
                      no-caps
                      label="Detalhes"
                      @click="participantDetail = scope.row"
                    /><q-btn
                      outline
                      dense
                      icon="more_vert"
                      :aria-label="'Ações de ' + scope.row.displayName"
                      ><q-menu dark class="profile-glass-menu"
                        ><q-list
                          ><q-item
                            clickable
                            v-close-popup
                            :disable="busy"
                            @click="unlinkParticipant(scope.row)"
                            ><q-item-section>Desvincular cliente</q-item-section></q-item
                          ></q-list
                        ></q-menu
                      ></q-btn
                    >
                  </div></q-td
                ></template
              >
            </q-table>
            <div
              v-else
              class="contract-participants"
              :class="{ 'contract-participants--list': participantLayout === 'list' }"
            >
              <article
                v-for="p in detail.state.data?.participants || []"
                :key="p.clientId"
                class="contract-participant"
              >
                <div class="contract-participant-identity">
                  <img
                    :src="
                      ['PJ', 'Organization'].includes(p.personType)
                        ? '/icons/contracts/ct08-building2.svg'
                        : '/icons/contracts/ct08-user.svg'
                    "
                    alt=""
                  />
                  <div>
                    <h3>{{ p.displayName }}</h3>
                    <small>Vínculo desde {{ dateLabel(p.linkedAtUtc) }}</small>
                  </div>
                </div>
                <dl>
                  <div>
                    <dt>Participação</dt>
                    <dd>
                      {{ contractPercentageLabel(p.allocationPercentage) }}
                    </dd>
                  </div>
                  <div>
                    <dt>Aportes totais</dt>
                    <dd class="contract-participant-credit">
                      {{ money(p.contributedAmount, currencyCode) }}
                    </dd>
                  </div>
                  <div>
                    <dt>Retiradas totais</dt>
                    <dd>Indisponível</dd>
                  </div>
                  <div>
                    <dt>Posição atual</dt>
                    <dd>{{ money(availableIndexedValue(p.currentValue), currencyCode) }}</dd>
                  </div>
                </dl>
                <dl class="contract-participant-activity">
                  <div>
                    <dt>Último depósito:</dt>
                    <dd>Indisponível</dd>
                  </div>
                  <div>
                    <dt>Última retirada:</dt>
                    <dd>Indisponível</dd>
                  </div>
                </dl>
                <div class="contract-participant-actions">
                  <q-btn
                    outline
                    no-caps
                    label="Ver Detalhes"
                    class="contract-participant-details"
                    @click="participantDetail = p"
                    ><img src="/icons/contracts/ct04-basic.svg" alt="" /></q-btn
                  ><q-btn outline dense icon="more_vert" :aria-label="'Ações de ' + p.displayName"
                    ><q-menu dark class="profile-glass-menu"
                      ><q-list
                        ><q-item
                          clickable
                          v-close-popup
                          :disable="busy"
                          @click="unlinkParticipant(p)"
                          ><q-item-section>Desvincular cliente</q-item-section></q-item
                        ></q-list
                      ></q-menu
                    ></q-btn
                  >
                </div>
              </article>
            </div></contract-panel
          >
          <q-expansion-item
            v-model="expandedSections.engines"
            class="contract-expansion"
            expand-icon="img:/icons/contracts/chevron.svg"
            ><template #header
              ><span class="contract-engine-icon"
                ><img src="/icons/contracts/pulse.svg" alt=""
              /></span>
              <div class="contract-expansion-title">
                <strong>Motores e Operações do Contrato</strong
                ><small>Motores vinculados, distribuição e operações do contrato.</small>
              </div>
              <span>{{
                financeLabel(detail.state.data?.primaryEngine?.connectionStatus)
              }}</span></template
            ><contract-engines :state="engines.state" @retry="loadEngines"
          /></q-expansion-item>
          <q-expansion-item
            v-model="expandedSections.assets"
            class="contract-expansion"
            expand-icon="img:/icons/contracts/chevron.svg"
            ><template #header
              ><img class="contract-section-icon" src="/icons/contracts/assets.svg" alt="" />
              <div class="contract-expansion-title">
                <strong>Ativos do Contrato</strong
                ><small
                  >{{
                    assets.state.data?.summary?.assetCount ??
                    detail.state.data?.assetUniverseSummary?.assetCount ??
                    '—'
                  }}
                  ativos vinculados</small
                >
              </div></template
            ><contract-assets :state="assets.state" :busy="busy" @retry="loadAssets" />
          </q-expansion-item>
          <q-expansion-item
            v-model="expandedSections.debts"
            class="contract-expansion"
            expand-icon="img:/icons/contracts/chevron.svg"
            ><template #header
              ><img class="contract-section-icon" src="/icons/contracts/debt.svg" alt="" />
              <div class="contract-expansion-title">
                <strong>Dívidas Vinculadas ao Contrato</strong><small>{{ debtSummary }}</small>
              </div></template
            ><debt-registry
              :contract-id="id"
              @changed="loadDebts"
              :state="debts.state"
              :participants="detail.state.data?.participants || []"
              :currency="currencyCode"
              @retry="loadDebts"
            />
          </q-expansion-item>
          <q-expansion-item
            v-model="expandedSections.documents"
            class="contract-expansion"
            expand-icon="img:/icons/contracts/chevron.svg"
            ><template #header
              ><img class="contract-section-icon" src="/icons/contracts/summary.svg" alt="" />
              <div class="contract-expansion-title">
                <strong>Documentos do Contrato</strong
                ><small>{{
                  contractFileCount === null
                    ? 'Arquivos e documentos dos participantes'
                    : `${(documents.state.data?.length || 0) + contractFileCount} documentos`
                }}</small>
              </div></template
            ><contract-documents
              add-label="Vincular Documento do Participante"
              :state="documents.state"
              :busy="busy"
              :opening="opening"
              :downloading="downloading"
              @retry="loadDocuments"
              @add="documentOpen = true"
              @open="openDocument"
              @download="downloadContractDocument"
              @remove="unlinkDocument"
            />
            <contract-file-manager
              :key="id"
              :contract-id="id"
              @changed="loadHistory"
              @loaded="contractFileCount = $event"
            />
          </q-expansion-item>
          <contract-panel title="Histórico de Aportes do Capital Base" icon="wallet"
            ><template #actions
              ><span
                >Capital Inicial:
                {{ money(detail.state.data?.initialContractualCapital, currencyCode) }} ·
                Consolidado:
                {{ money(detail.state.data?.initialConsolidatedCapital, currencyCode) }}</span
              ></template
            >
            <resource-state :state="contributions.state" @retry="loadContributions">
              <q-table
                dark
                flat
                dense
                hide-pagination
                :rows="contributionRows"
                :columns="contributionColumns"
                row-key="id"
                :pagination="{ rowsPerPage: 0 }"
                no-data-label="Nenhum aporte adicional registrado."
              />
              <p v-if="contributions.state.data?.pagination?.hasNextPage" class="contract-muted">
                Exibindo os 100 aportes mais recentes.
              </p>
            </resource-state></contract-panel
          >
          <contract-performance />
          <contract-panel id="contract-history" title="Histórico de Alterações" icon="history"
            ><resource-state :state="history.state" @retry="loadHistory"
              ><q-table
                dark
                flat
                dense
                hide-pagination
                wrap-cells
                :rows="historyRows"
                :columns="historyColumns"
                row-key="id"
                :pagination="{ rowsPerPage: 0 }"
                no-data-label="Nenhuma alteração registrada." /></resource-state
          ></contract-panel></div
      ></resource-state>
    </main>
    <q-dialog v-model="optionalConfirmation" :persistent="busy"
      ><q-card class="contract-optional-dialog"
        ><h2>Criar o contrato sem estes itens?</h2>
        <p>O contrato pode ser criado, mas você não incluiu:</p>
        <ul>
          <li v-for="item in optionalMissing" :key="item.label">
            <b>{{ item.label }}:</b> {{ item.message }}
          </li>
        </ul>
        <p>
          {{
            optionalMissing.length === 2
              ? 'Os dois são opcionais e podem ser incluídos depois, no contrato aberto.'
              : 'Este item é opcional e pode ser incluído depois, no contrato aberto.'
          }}
        </p>
        <footer>
          <q-btn
            outline
            no-caps
            label="Voltar e Incluir"
            :disable="busy"
            @click="optionalConfirmation = false"
          /><q-btn
            outline
            no-caps
            label="Criar Assim Mesmo"
            :loading="busy"
            @click="requestSave(true, true)"
          /></footer></q-card
    ></q-dialog>
    <contract-participant-dialog
      v-if="clientOpen && !draft && canAddContractParticipant(detail.state.data)"
      :busy="busy"
      :initial-client="entryRequested ? requestContext?.client : null"
      :existing-ids="(detail.state.data?.participants || []).map((p) => p.clientId)"
      :submit="includeParticipant"
      :currency="currencyCode"
      :contract="detail.state.data"
      :engines="engines.state"
      :retry-engines="loadEngines"
      @close="clientOpen = false"
    />
    <contract-capital-distribution
      v-if="clientOpen && draft && selectedOrigin?.code === 'CONTRACT_VALUE'"
      :allocations="form.clientAllocations"
      :capital="form.initialContractualCapital"
      :currency="currencyCode"
      @confirm="form.clientAllocations = $event"
      @close="clientOpen = false"
    />
    <contract-wallet-capital
      v-if="clientOpen && draft && walletOrigin && form.currencyId"
      :currency="currencyCode"
      :initial-client="configuringRequest ? requestContext?.client : null"
      :existing-ids="form.clientAllocations.map((row) => row.clientId)"
      @confirm="form.clientAllocations.push($event)"
      @close="clientOpen = false"
    />
    <q-dialog
      v-if="draft && !['CONTRACT_VALUE', 'CLIENT_WALLET'].includes(selectedOrigin?.code)"
      v-model="clientOpen"
      :persistent="busy"
      ><q-card class="contract-modal"
        ><h2>{{ draft ? 'Selecionar clientes para vincular' : 'Adicionar cliente vinculado' }}</h2>
        <customer-select v-model="selectedClient" @resolved="selectedClientData = $event" />
        <div class="contract-modal-actions">
          <q-btn flat no-caps label="Cancelar" :disable="busy" @click="clientOpen = false" /><q-btn
            outline
            no-caps
            label="Adicionar"
            :disable="!selectedClient || busy"
            @click="addClient"
          /></div></q-card
    ></q-dialog>
    <contract-asset-dialog
      v-if="assetOpen"
      :busy="busy"
      :submit="addAsset"
      :asset="assetEditing"
      @close="assetOpen = false"
    />
    <q-dialog v-model="documentOpen" :persistent="busy"
      ><q-card class="contract-modal"
        ><h2>Documentos do Contrato</h2>
        <label-form text-label="Cliente"
          ><glass-select
            v-model="documentClient"
            :options="
              (detail.state.data?.participants || []).map((p) => ({ ...p, label: p.displayName }))
            "
            option-value="clientId"
            option-label="displayName"
            aria-label="Cliente do documento" /></label-form
        ><customer-document-select v-model="documentId" :customer-id="documentClient" /><q-checkbox
          v-model="documentVisible"
          label="Liberar ao cliente" />
        <div class="contract-modal-actions">
          <q-btn
            flat
            no-caps
            label="Cancelar"
            :disable="busy"
            @click="documentOpen = false"
          /><q-btn
            outline
            no-caps
            label="Vincular documento"
            :disable="!documentId || busy"
            @click="linkDocument"
          /></div></q-card
    ></q-dialog>
    <participant-detail-panel
      v-if="participantDetail"
      :participant="participantDetail"
      :contract-id="id"
      :currency="currencyCode"
      @close="participantDetail = null"
    />
  </div>
</template>

<script setup>
import { primaryEngineBinding, availableIndexedValue } from 'src/services/indexedProjection'
import ContractComposition from './ContractComposition.vue'
import InformationIcon from 'src/components/Entity/InformationIcon.vue'
import { WALLET_CURRENCIES } from 'src/services/walletModel'
import { ref, computed, watch, nextTick, onScopeDispose } from 'vue'
import { useQuasar } from 'quasar'
import { onBeforeRouteLeave, onBeforeRouteUpdate } from 'vue-router'
import ContractRequestBanner from './ContractRequestBanner.vue'
import ContractRequestClient from './ContractRequestClient.vue'
import ContractPanel from './ContractPanel.vue'
import ContractCapitalDistribution from './ContractCapitalDistribution.vue'
import ContractAssignedClients from './ContractAssignedClients.vue'
import ContractWalletCapital from './ContractWalletCapital.vue'
import ContractPerformance from './ContractPerformance.vue'
import ContractAssets from './ContractAssets.vue'
import ContractAssetDialog from './ContractAssetDialog.vue'
import ContractEngines from './ContractEngines.vue'
import ContractDocuments from './ContractDocuments.vue'
import ContractFileManager from './ContractFileManager.vue'
import DebtRegistry from './DebtRegistry.vue'
import ParticipantDetailPanel from './ParticipantDetail.vue'
import ContractParticipantDialog from './ContractParticipantDialog.vue'
import LabelForm from 'src/components/Form/LabelForm.vue'
import GlassSelect from 'src/components/Entity/GlassSelect.vue'
import {
  contractPendingFields,
  missingContractOptionals,
  contractApiIssues,
} from 'src/services/contractValidation'
import ContractMarketSets from './ContractMarketSets.vue'
import MoneyInput from 'src/components/Form/MoneyInput.vue'
import CurrencySelect from 'src/components/Finance/CurrencySelect.vue'
import CustomerSelect from 'src/components/Finance/CustomerSelect.vue'
import CustomerDocumentSelect from 'src/components/Finance/CustomerDocumentSelect.vue'
import ResourceState from 'src/components/Finance/ResourceState.vue'
import { useContractWorkspace } from 'src/composables/useContractWorkspace'
import {
  financeWrite,
  money,
  dateLabel,
  financeLabel,
  endpointLabel,
  columns,
} from 'src/services/financeService'
import { centsDecimal } from 'src/services/contractDistribution'
import {
  participantEntryPayload,
  canAddContractParticipant,
} from 'src/services/contractParticipantEntry'
import { walletCapitalTotal } from 'src/services/contractWalletCapital'
import { contractPercentageLabel } from 'src/services/contractDistribution'
import {
  contractAssetSelection,
  contractAssetVenue,
  stageContractAsset,
} from 'src/services/eligibleCryptoModel'
import { contractMovements } from 'src/services/contractMovements'
import { contractTermOptions, contractEndDate } from 'src/services/financeModels'
import { auditAction, auditField, auditValue } from 'src/services/auditModel'
import { createDocumentWindow } from 'src/services/documentWindow'
import { downloadDocument, getDocumentTemporaryUrl } from 'src/services/documentAdminService'
const props = defineProps({
  contractId: { type: String, default: null },
  historyRequested: Boolean,
  sourceRequestId: { type: String, default: null },
  requestContext: { type: Object, default: null },
  entryRequested: Boolean,
})
const emit = defineEmits(['close', 'saved', 'request'])
const $q = useQuasar()
const {
  id,
  form,
  termValue,
  termUnit,
  endDate,
  editing,
  busy,
  error,
  serverIssues,
  stagedAssets,
  assetsChanged,
  draft,
  detail,
  catalog,
  assets,
  documents,
  engines,
  debts,
  history,
  contributions,
  presets,
  regions,
  pending,
  resetForm,
  loadDetail,
  loadCatalog,
  loadAssets,
  loadDocuments,
  loadEngines,
  loadDebts,
  loadHistory,
  loadContributions,
  loadPresets,
  loadRegions,
  save,
  writeSection,
} = useContractWorkspace(props, emit, $q.notify)
const currentCurrency = computed(() =>
  detail.state.data?.currency
    ? { ...detail.state.data.currency, name: detail.state.data.currency.isoCode }
    : null,
)
const termOptions = contractTermOptions,
  currencyCode = ref('BRL'),
  clientOpen = ref(false),
  assetOpen = ref(false),
  assetEditing = ref(null),
  documentOpen = ref(false),
  selectedClient = ref(null),
  selectedClientData = ref(null),
  documentClient = ref(null),
  documentId = ref(null),
  documentVisible = ref(false),
  participantDetail = ref(null),
  expandedSections = ref({ engines: false, assets: false, debts: false, documents: false }),
  participantLayout = ref('cards'),
  presetBusy = ref(null),
  opening = ref(null),
  downloading = ref(null)
const fileManager = ref(null)
const validationAttempt = ref(null),
  draftWarning = ref(false),
  optionalConfirmation = ref(false),
  stagedDocumentCount = ref(0)
const pendingFields = computed(() => [
  ...contractPendingFields(
    form.value,
    termValue.value,
    termUnit.value,
    catalog.state.data?.origins,
  ),
  ...serverIssues.value.filter(
    (issue) =>
      !contractPendingFields(
        form.value,
        termValue.value,
        termUnit.value,
        catalog.state.data?.origins,
      ).some((local) => local.field === issue.field),
  ),
])
const cardIssues = (card) =>
  validationAttempt.value ? pendingFields.value.filter((issue) => issue.card === card) : []
const fieldIssue = (field) =>
  validationAttempt.value
    ? pendingFields.value.find((issue) => issue.field === field)?.message || ''
    : ''
watch(
  () => JSON.stringify({ ...form.value, term: { value: termValue.value, unit: termUnit.value } }),
  (nextValue, previousValue) => {
    if (!previousValue) return
    const next = JSON.parse(nextValue),
      previous = JSON.parse(previousValue)
    serverIssues.value = serverIssues.value.filter(
      (issue) => JSON.stringify(next[issue.field]) === JSON.stringify(previous[issue.field]),
    )
  },
)
watch(
  () => pending.state.data,
  (value) => {
    if (!value) return
    serverIssues.value = contractApiIssues({ response: { data: { errors: value.items || [] } } })
    if (serverIssues.value.length) validationAttempt.value = 'warning'
  },
)
const optionalMissing = computed(() =>
  missingContractOptionals(stagedAssets.value.length, stagedDocumentCount.value),
)
async function requestSave(finalize, confirmed = false) {
  if (busy.value) return
  if (!draft.value) return save(false)
  validationAttempt.value = finalize ? 'negative' : 'warning'
  if (pendingFields.value.length) {
    if (finalize) {
      error.value = ''
      return
    }
    if (!confirmed) {
      draftWarning.value = true
      return
    }
  }
  if (finalize && optionalMissing.value.length && !confirmed) {
    optionalConfirmation.value = true
    return
  }
  try {
    await save(
      finalize,
      (contractId) => fileManager.value?.flush(contractId),
      fileManager.value?.draftFiles() || [],
    )
  } finally {
    optionalConfirmation.value = false
    draftWarning.value = false
  }
}
const documentWindow = createDocumentWindow()
let active = true
onScopeDispose(() => {
  active = false
  documentWindow.dispose()
})
watch(
  () => detail.state.data?.currency?.isoCode,
  (v) => {
    if (v) currencyCode.value = v
  },
  { immediate: true },
)
const selectedOrigin = computed(() =>
  catalog.state.data?.origins.find((o) => o.id === form.value.initialCapitalOriginId),
)
const walletOrigin = computed(() => selectedOrigin.value?.code === 'CLIENT_WALLET')
watch(
  [walletOrigin, () => form.value.clientAllocations],
  () => {
    if (walletOrigin.value && draft.value) {
      const total = walletCapitalTotal(form.value.clientAllocations || [])
      form.value.initialContractualCapital = total === null ? null : centsDecimal(total)
    }
  },
  { deep: true },
)
const configuringRequest = ref(false)
const pendingRequest = computed(
  () =>
    draft.value &&
    !!props.requestContext &&
    !form.value.clientAllocations.some(
      (row) => row.clientId === props.requestContext.client.customerId,
    ),
)
function configureRequest() {
  configuringRequest.value = true
  clientOpen.value = true
}
watch(clientOpen, (value) => {
  if (!value) configuringRequest.value = false
})
watch(
  () => [props.entryRequested, props.requestContext, detail.state.loading],
  () => {
    if (
      props.entryRequested &&
      props.requestContext &&
      !detail.state.loading &&
      canAddContractParticipant(detail.state.data)
    )
      clientOpen.value = true
  },
  { immediate: true },
)
function setCurrencyCode(code) {
  currencyCode.value = code
  form.value.currencyCode = code
}
const primaryConnection = computed(
  () => primaryEngineBinding(engines.state.data) || detail.state.data?.primaryEngine,
)
const connectionDate = computed(() =>
  primaryConnection.value?.connectedAtUtc
    ? new Date(primaryConnection.value.connectedAtUtc).toLocaleString('pt-BR', {
        timeZone: 'America/Sao_Paulo',
      })
    : '',
)
const expectedEnd = computed(() => {
  const sameTerm =
    termValue.value === detail.state.data?.term?.value &&
    termUnit.value === detail.state.data?.term?.unit
  if (!draft.value && sameTerm) return endDate.value
  return contractEndDate(form.value.startDate, { value: termValue.value, unit: termUnit.value })
})
const baseline = ref('')
watch(
  () => detail.state.data,
  () => {
    baseline.value = JSON.stringify([form.value, termValue.value, termUnit.value, endDate.value])
  },
  { flush: 'post' },
)
const dirty = computed(
  () =>
    JSON.stringify([form.value, termValue.value, termUnit.value, endDate.value]) !== baseline.value,
)
const participantsCollapsed = ref(false)
const participantColumns = computed(() =>
  columns([
    ['client', 'Cliente'],
    ['status', 'Status', (row) => financeLabel(row.clientStatus)],
    ['linkedAtUtc', 'Vínculo', (row) => dateLabel(row.linkedAtUtc)],
    [
      'allocationPercentage',
      'Participação',
      (row) => contractPercentageLabel(row.allocationPercentage),
    ],
    ['contributedAmount', 'Aportes', (row) => money(row.contributedAmount, currencyCode.value)],
    ['withdrawals', 'Retiradas', () => 'Indisponível'],
    [
      'position',
      'Posição Atual',
      (row) => money(availableIndexedValue(row.currentValue), currencyCode.value),
    ],
    ['lastDeposit', 'Último Depósito', () => 'Indisponível'],
    ['lastWithdrawal', 'Última Retirada', () => 'Indisponível'],
    ['actions', 'Ações'],
  ]),
)
const debtSummary = computed(() => {
  if (!Array.isArray(debts.state.data)) return 'Consulta indisponível'
  const rows = debts.state.data
  const known = rows.every(
    (row) =>
      row.currencyIsoCode === currencyCode.value &&
      typeof row.outstandingAmount === 'number' &&
      Number.isFinite(row.outstandingAmount),
  )
  const total = known
    ? money(
        rows.reduce((sum, row) => sum + row.outstandingAmount, 0),
        currencyCode.value,
      )
    : 'Indisponível'
  const dates = rows
    .filter((row) => !['Settled', 'Canceled'].includes(row.status))
    .map((row) => row.installments?.nextDueDate)
    .filter(Boolean)
    .sort()
  return `${rows.length} ${rows.length === 1 ? 'dívida' : 'dívidas'} • Saldo total: ${total} • Próx. vencimento: ${dates.length ? dateLabel(dates[0]) : '—'}`
})
const contractFileCount = ref(null)
watch(id, () => {
  contractFileCount.value = null
})
const participantName = (clientId) =>
  detail.state.data?.participants?.find((p) => p.clientId === clientId)?.displayName || 'Cliente'
const summary = computed(() => [
  { label: 'Nome', value: form.value.name || '—' },
  { label: 'Clientes Vinculados', value: form.value.clientAllocations?.length || 0 },
  {
    label: 'Capital Inicial',
    value: money(form.value.initialContractualCapital, currencyCode.value),
  },
  {
    label: 'Consolidado',
    value:
      draft.value && ['CONTRACT_VALUE', 'CLIENT_WALLET'].includes(selectedOrigin.value?.code)
        ? money(form.value.initialContractualCapital, currencyCode.value)
        : money(detail.state.data?.initialConsolidatedCapital, currencyCode.value),
  },
  { label: 'Moeda Firmada', value: currencyCode.value },
  {
    label: 'Origem do Capital',
    value:
      selectedOrigin.value?.code === 'CONTRACT_VALUE'
        ? 'Valor atribuído'
        : selectedOrigin.value?.name || '—',
  },
  {
    label: 'Motor Principal',
    value:
      catalog.state.data?.engines.find((e) => e.id === form.value.primaryEngineId)?.name || '—',
  },
  { label: 'Data/Hora da Conexão', value: connectionDate.value || 'Indisponível' },
  {
    label: 'Prazo',
    value: termValue.value
      ? termValue.value + ' ' + (termOptions.find((o) => o.value === termUnit.value)?.label || '')
      : '—',
  },
  { label: 'Término', value: dateLabel(expectedEnd.value) },
  {
    label: 'Status Inicial',
    value:
      catalog.state.data?.statuses.find((s) => s.id === form.value.initialContractStatusId)?.name ||
      'Rascunho',
  },
])
const summaryGroups = computed(() => [
  summary.value.slice(0, 1),
  summary.value.slice(1, 4),
  summary.value.slice(4, 6),
  summary.value.slice(6, 8),
  summary.value.slice(8),
])
const currencyDefinition = computed(() =>
  WALLET_CURRENCIES.find((c) => c.code === currencyCode.value),
)
const headerMetrics = computed(() => {
  const d = detail.state.data
  return d
    ? [
        {
          label: 'Início do Contrato',
          value: dateLabel(d.startDate),
          caption:
            d.startDate && d.expectedEndDate
              ? `Período: ${d.startDate.slice(0, 4)} — ${d.expectedEndDate.slice(0, 4)}`
              : '',
          icon: 'calendar',
        },
        {
          label: 'Fim do Contrato',
          value: dateLabel(d.expectedEndDate),
          caption: d.expectedEndDate
            ? Date.parse(d.expectedEndDate) > Date.now()
              ? `${Math.ceil((Date.parse(d.expectedEndDate) - Date.now()) / 86400000)} dias restantes`
              : 'Prazo encerrado'
            : '',
          icon: 'clock',
        },
        {
          label: 'Capital Inicial Contratual',
          value: money(d.initialContractualCapital, currencyCode.value),
          icon: 'wallet',
        },
        {
          label: 'Capital Consolidado',
          value: money(d.initialConsolidatedCapital, currencyCode.value),
          caption: 'Inicial + aportes',
          icon: 'coins',
        },
        {
          label: 'Saldo Atual',
          value: money(d.currentBalance, currencyCode.value),
          icon: 'debt',
        },
        {
          label: 'Moeda Firmada',
          value: currencyDefinition.value
            ? `${currencyDefinition.value.symbol} · ${currencyDefinition.value.code}`
            : d.currency?.isoCode || '—',
          caption: currencyDefinition.value?.name,
          icon: 'coins',
        },
      ]
    : []
})
const contributionRows = computed(
  () => contractMovements(contributions.state.data?.items || [], id.value).deposits,
)
const contributionColumns = columns([
  ['requestedAtUtc', 'Data', (r) => dateLabel(r.requestedAtUtc)],
  [
    'type',
    'Tipo de Aporte',
    (r) => (r.type === 'ContractOperation' ? 'Aporte adicional' : financeLabel(r.type)),
  ],
  ['amount', 'Valor', (r) => money(r.amount, r.currencyIsoCode)],
  ['currencyIsoCode', 'Moeda'],
  [
    'source',
    'Origem / Canal',
    (r) => [endpointLabel(r.source), r.requestNumber].filter(Boolean).join(' · ') || '—',
  ],
  ['createdBy', 'Responsável', (r) => r.createdBy?.displayName || '—'],
])
const historyRows = computed(() =>
  Array.isArray(history.state.data) ? history.state.data : history.state.data?.items || [],
)
const historyColumns = columns([
  [
    'occurredAtUtc',
    'Data/Hora',
    (r) => (r.occurredAtUtc ? new Date(r.occurredAtUtc).toLocaleString('pt-BR') : '—'),
  ],
  ['actor', 'Autor', (r) => r.actorName || r.performedBy?.displayName || '—'],
  ['action', 'Alteração', (r) => auditAction(r.action).label],
  [
    'changedFields',
    'Anterior → Novo',
    (r) =>
      r.field
        ? `${auditField(r.field)}: ${auditValue(r.field, r.oldValue, currencyCode.value)} → ${auditValue(r.field, r.newValue, currencyCode.value)}`
        : '—',
  ],
])
function beginEdit() {
  resetForm()
  editing.value = true
  baseline.value = JSON.stringify([form.value, termValue.value, termUnit.value, endDate.value])
}
function cancel() {
  if (busy.value) return
  if (id.value && !draft.value && editing.value) {
    resetForm()
    editing.value = false
  } else emit('close')
}
onBeforeRouteLeave(() => !busy.value)
onBeforeRouteUpdate(() => !busy.value)
async function addClient() {
  const key = selectedClient.value
  if (!key || busy.value) return
  if (form.value.clientAllocations.some((p) => p.clientId === key)) {
    error.value = 'Este cliente já está vinculado.'
    return
  }
  if (draft.value)
    form.value.clientAllocations.push({
      clientId: key,
      allocatedAmount: null,
      displayName: selectedClientData.value?.displayName || 'Cliente',
    })
  else if (
    !(await writeSection('post', 'participants', { clientId: key, allocatedAmount: null }, () =>
      loadDetail(),
    ))
  )
    return
  clientOpen.value = false
  selectedClient.value = null
  selectedClientData.value = null
}
async function includeParticipant(input) {
  if (!canAddContractParticipant(detail.state.data) || busy.value)
    return { success: false, message: 'O contrato não está disponível para inclusão.' }
  try {
    const requestId =
      props.requestContext?.client?.customerId === input.clientId ? props.sourceRequestId : null
    const payload = participantEntryPayload(input, currencyCode.value, requestId)
    const success = await writeSection('post', 'participants', payload, loadContributions)
    if (success) emit('saved', id.value)
    return { success, message: success ? '' : error.value }
  } catch (e) {
    return { success: false, message: e.message }
  }
}

function removeClient(key) {
  form.value.clientAllocations = form.value.clientAllocations.filter((p) => p.clientId !== key)
}
function openAsset(asset = null) {
  assetEditing.value = asset
  assetOpen.value = true
}
async function addAsset(a) {
  if (!a?.id || busy.value) return false
  if (assetEditing.value?.contractAssetId) {
    const saved = await writeSection(
      'patch',
      `assets/${assetEditing.value.contractAssetId}`,
      { networkId: (a.selectedNetwork || a.network)?.id },
      loadAssets,
    )
    if (saved) {
      assetOpen.value = false
      assetEditing.value = null
    }
    return saved
  }
  if (editing.value && draft.value) {
    const next = stageContractAsset(stagedAssets.value, a)
    if (next !== stagedAssets.value) {
      stagedAssets.value = next
      assetsChanged.value = true
    }
  } else if (!(await writeSection('post', 'assets', contractAssetSelection([a]), loadAssets)))
    return
  assetOpen.value = false
  return true
}
function removeStagedAsset(a) {
  stagedAssets.value = stagedAssets.value.filter((x) => (x.assetId || x.id) !== (a.assetId || a.id))
  assetsChanged.value = true
}
async function createMarketSet(selection) {
  const result = await financeWrite('post', 'admin/contracts/catalog/market-sets', {
    name: selection.name,
    regionIds: selection.regionIds,
  })
  if (!result?.id) throw Error('unconfirmed')
  await loadPresets()
  return result
}
async function usePreset(preset) {
  if (presetBusy.value) return
  presetBusy.value = preset.id
  try {
    if (draft.value) {
      form.value.marketSetId = preset.id
      assetsChanged.value = true
      $q.notify({ type: 'positive', message: 'Conjunto selecionado para o contrato.' })
    } else {
      await writeSection(
        'post',
        'assets',
        { marketSetId: preset.id, presetSetId: null, assetIds: null, assets: null },
        loadAssets,
      )
    }
    await loadPresets()
  } catch {
    if (active) error.value = 'Não foi possível aplicar o conjunto. Tente novamente.'
  } finally {
    if (active) presetBusy.value = null
  }
}
function confirmRemove(action) {
  $q.dialog({
    title: 'Remover vínculo',
    message: 'Confirma a remoção deste vínculo do contrato?',
    cancel: true,
  }).onOk(action)
}
function unlinkParticipant(p) {
  confirmRemove(() =>
    writeSection('delete', `participants/${p.clientId}`, undefined, () => loadDetail()),
  )
}
function unlinkAsset(a) {
  confirmRemove(() => writeSection('delete', `assets/${a.contractAssetId}`, undefined, loadAssets))
}
function unlinkDocument(d) {
  confirmRemove(() => writeSection('delete', `documents/${d.documentId}`, undefined, loadDocuments))
}
async function linkDocument() {
  if (
    await writeSection(
      'post',
      'documents',
      { documentId: documentId.value, description: null, visibleToClient: documentVisible.value },
      loadDocuments,
    )
  ) {
    documentOpen.value = false
    documentId.value = null
  }
}
async function openDocument(d) {
  if (opening.value) return
  opening.value = d.documentId
  try {
    await documentWindow.open(
      async () => {
        const r = await getDocumentTemporaryUrl(d.documentId)
        return r?.url || r?.temporaryUrl
      },
      { current: () => active },
    )
  } catch {
    if (active) error.value = 'Não foi possível abrir o documento. Tente novamente.'
  } finally {
    if (active) opening.value = null
  }
}
async function downloadContractDocument(d) {
  if (downloading.value) return
  downloading.value = d.documentId
  try {
    const response = await downloadDocument(d.documentId)
    if (!active) return
    const url = URL.createObjectURL(response.data)
    const link = document.createElement('a')
    link.href = url
    link.download = d.fileName || 'documento'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  } catch {
    if (active) error.value = 'Não foi possível baixar o documento. Tente novamente.'
  } finally {
    if (active) downloading.value = null
  }
}

watch(
  () => [props.historyRequested, history.state.loading, editing.value],
  async () => {
    if (props.historyRequested && !history.state.loading && !editing.value) {
      await nextTick()
      if (active) document.getElementById('contract-history')?.scrollIntoView({ block: 'start' })
    }
  },
  { flush: 'post', immediate: true },
)
</script>
<style scoped>
.contract-workspace {
  color: var(--sa-text, #fff);
  min-width: 0;
}
.contract-heading {
  padding: 18px 24px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  background: linear-gradient(182deg, rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.02));
  backdrop-filter: blur(20px);
}
.contract-heading__bar {
  max-width: 1280px;
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}
.contract-heading__identity {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}
.contract-heading h1 {
  font-size: 20px;
  line-height: 28px;
  font-weight: 700;
  margin: 0;
  overflow-wrap: anywhere;
}
.contract-heading p {
  font-size: 12px;
  margin: 0;
  color: rgba(255, 255, 255, 0.65);
}
.contract-heading__actions {
  display: flex;
  gap: 12px;
  flex-shrink: 0;
}
.contract-workspace :deep(.q-btn) {
  border-radius: 8px;
  font-size: 14px;
  min-height: 36px;
}
.contract-heading :deep(.q-btn) {
  background: rgba(255, 255, 255, 0.03);
}
.contract-heading img,
.contract-toolbar img {
  flex: none;
  margin-right: 8px;
}
.contract-edit-icon {
  order: -1;
  margin-right: 8px;
}
.contract-main {
  max-width: 1328px;
  padding: 40px 24px;
  margin: auto;
}
.contract-create-grid {
  display: grid;
  grid-template-columns: minmax(0, 2.08fr) minmax(280px, 1fr);
  gap: 32px;
}
.contract-fields,
.contract-side,
.contract-open-sections {
  display: flex;
  flex-direction: column;
  gap: 32px;
  min-width: 0;
}
.contract-side {
  align-self: start;
}
.contract-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.contract-row--three {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.contract-term {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 110px;
  gap: 8px;
}
.contract-end {
  margin-top: 24px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.03);
}
.contract-end strong,
.contract-end small {
  display: block;
}
.contract-end span {
  font-size: 12px;
  max-width: 200px;
  margin-left: auto;
  text-align: right;
  color: rgba(255, 255, 255, 0.6);
}
.contract-spacing {
  margin-top: 24px;
}
.contract-origins {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.contract-origins label {
  padding: 12px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  align-items: center;
  gap: 12px;
}
.contract-workspace small,
.contract-muted {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.65);
}
.contract-workspace :deep(.LabelForm) {
  min-width: 0;
}
.contract-workspace :deep(.q-field__control) {
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.09), rgba(0, 0, 0, 0.02));
  border-radius: 8px;
}
.contract-workspace :deep(.q-field--outlined .q-field__control:before) {
  border-color: rgba(255, 255, 255, 0.12);
}
.contract-workspace :deep(.q-field__native),
.contract-workspace :deep(.q-field__input) {
  color: inherit;
  font-size: 14px;
}
.contract-preset-grid,
.contract-upload-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.contract-preset {
  padding: 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
}
.contract-preset strong,
.contract-preset small {
  display: block;
}
.contract-preset :deep(.q-btn) {
  width: 100%;
  margin-top: 10px;
}
.contract-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 24px 0;
}
.contract-upload-grid :deep(.q-btn__content) {
  flex-direction: column;
  gap: 12px;
  padding: 20px 8px;
}
.contract-empty {
  border: 1px dashed rgba(255, 255, 255, 0.18);
  border-radius: 8px;
  padding: 32px 16px;
  text-align: center;
  margin-bottom: 16px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}
.contract-empty img {
  display: block;
  margin: 0 auto 16px;
}
.contract-summary {
  margin: 0;
}
.contract-summary > div {
  padding: 10px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.contract-summary > div:last-child {
  border: 0;
}
.contract-summary dt {
  text-transform: uppercase;
  font-size: 12px;
  letter-spacing: 0.03em;
  color: rgba(255, 255, 255, 0.6);
}
.contract-summary dd {
  margin: 4px 0 0;
  font-weight: 500;
  font-size: 14px;
  overflow-wrap: anywhere;
}
.contract-optional {
  font-size: 12px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 5px;
  padding: 2px 8px;
}
.contract-client-line,
.contract-asset-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  gap: 8px;
}
.contract-client-line strong {
  min-width: 0;
  overflow-wrap: anywhere;
}
.contract-audit-note,
.contract-note {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  padding: 16px;
}
.contract-audit-note {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}
.contract-workspace h3 {
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  margin: 16px 0 8px;
}
.contract-metrics {
  max-width: 1552px;
  margin: 20px auto 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
}
.contract-metrics > div {
  position: relative;
  padding-left: 24px;
  min-width: 0;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
}
.contract-metrics img {
  position: absolute;
  left: 0;
  top: 2px;
}
.contract-metrics span {
  font-size: 11px;
  text-transform: uppercase;
  display: block;
}
.contract-metrics strong {
  font-size: 14px;
  overflow-wrap: anywhere;
  display: block;
}
.contract-metrics small {
  display: block;
  margin-top: 4px;
}
.contract-workspace--open .contract-main {
  max-width: 1600px;
}
.contract-workspace--open .contract-heading__bar {
  max-width: 1552px;
}
.contract-operational-title {
  font-size: 14px;
  line-height: 20px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin: 0;
}
.contract-participants {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.contract-participants--list {
  grid-template-columns: 1fr;
}
.contract-participant {
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 12px;
  padding: 16px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.04));
  min-width: 0;
}
.contract-participant h3 {
  margin: 0;
}
.contract-participant dl > div {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.contract-participant dt {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
}
.contract-participant dd {
  margin: 0;
  text-align: right;
}
.contract-participant-credit {
  color: #74ffa0;
}
.contract-participant .contract-participant-activity > div {
  border-bottom: 0;
  padding: 4px 0;
}
.contract-participant-activity dt {
  text-transform: none;
}
.contract-participant-activity dd {
  font-size: 12px;
}
.contract-expansion {
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  overflow: hidden;
  background: linear-gradient(160deg, rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0.04));
  backdrop-filter: blur(20px);
  box-shadow: 4px 4px 12px rgba(0, 0, 0, 0.13);
}
.contract-expansion :deep(.q-item) {
  padding: 24px;
}
.contract-expansion :deep(.q-expansion-item__content) {
  padding: 0 24px 24px;
}
.contract-section-icon {
  align-self: center;
  margin-right: 12px;
  flex: none;
}
.contract-expansion-title {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  gap: 4px;
}
.contract-expansion-title strong {
  text-transform: uppercase;
  font-size: 14px;
}
.contract-expansion-title small {
  font-size: 12px;
}
.contract-debt,
.contract-document,
.contract-engine {
  padding: 16px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.contract-document strong,
.contract-document small {
  display: block;
}
.contract-error {
  margin-bottom: 24px;
  background: rgba(255, 80, 80, 0.08);
}
.contract-modal {
  width: 512px;
  max-width: calc(100vw - 32px);
  padding: 24px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 12px;
  background: #17202e;
  color: white;
}
.contract-modal h2 {
  font-size: 18px;
  line-height: 26px;
  margin: 0 0 24px;
}
.contract-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
}
.contract-workspace :deep(.q-table),
.contract-workspace :deep(.q-table__container) {
  background: transparent;
}
.contract-open-sections :deep(.q-table__middle) {
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: #ffffff66 transparent;
}
@media (max-width: 1050px) {
  .contract-create-grid {
    grid-template-columns: minmax(0, 1fr) 300px;
    gap: 20px;
  }
  .contract-heading__bar {
    align-items: flex-start;
  }
  .contract-heading__actions {
    flex-wrap: wrap;
    justify-content: flex-end;
  }
  .contract-origins label {
    grid-template-columns: 1fr;
  }
  .contract-metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (max-width: 750px) {
  .contract-main {
    padding: 24px 16px;
  }
  .contract-heading {
    padding: 16px;
  }
  .contract-heading__bar {
    flex-direction: column;
    gap: 16px;
  }
  .contract-heading__actions {
    justify-content: flex-start;
    gap: 8px;
  }
  .contract-create-grid {
    display: flex;
    flex-direction: column;
  }
  .contract-side {
    width: 100%;
  }
  .contract-row,
  .contract-row--three {
    grid-template-columns: 1fr;
  }
  .contract-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .contract-participants {
    grid-template-columns: 1fr;
  }
  .contract-upload-grid,
  .contract-preset-grid {
    grid-template-columns: 1fr;
  }
  .contract-end span {
    max-width: 130px;
  }
  .contract-open-sections :deep(.profile-section__heading) {
    flex-wrap: wrap;
  }
  .contract-expansion :deep(.q-item) {
    padding: 16px;
  }
  .contract-expansion :deep(.q-expansion-item__content) {
    padding: 0 16px 16px;
  }
  .contract-fields,
  .contract-side,
  .contract-open-sections {
    gap: 24px;
  }
}
@media (min-width: 751px) and (max-width: 1200px) {
  .contract-create-grid {
    grid-template-columns: 1fr;
  }
  .contract-side {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  .contract-heading__bar {
    flex-direction: column;
    align-items: flex-start;
  }
  .contract-heading__actions {
    justify-content: flex-start;
  }
}
.contract-workspace--open :deep(.profile-section__heading) {
  padding: 16px;
  min-height: 54px;
}
.contract-workspace--open :deep(.profile-section__body) {
  padding: 16px;
}
.contract-workspace :deep(.q-btn--outline:before) {
  border-color: rgba(255, 255, 255, 0.2);
}
.contract-workspace :deep(.q-btn-toggle) {
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.03);
  box-shadow: none;
}
.contract-workspace :deep(.q-btn-toggle .q-btn.bg-primary) {
  background: rgba(180, 141, 255, 0.18) !important;
  color: #d6c5f5 !important;
}

.contract-title-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  min-width: 0;
}
.contract-title-line h1 {
  font-size: 18px;
  overflow-wrap: anywhere;
}
.contract-title-icon {
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  padding: 9px;
  background: rgba(255, 255, 255, 0.04);
  flex: none;
}
.contract-title-icon img {
  display: block;
  margin: 0;
}
.contract-header-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin: 0 !important;
}
.contract-header-meta span {
  display: flex;
  align-items: center;
  gap: 4px;
}
.contract-header-meta span img {
  width: 12px;
  height: 12px;
  margin: 0;
}
.contract-status {
  display: inline-flex;
  align-items: center;
  border: 1px solid currentColor;
  border-radius: 8px;
  text-transform: uppercase;
  font-size: 10px;
  padding: 4px 8px;
}
.contract-status--active {
  color: #74ffa0;
  background: rgba(0, 122, 85, 0.2);
}
.contract-status--suspended {
  color: #ffdb76;
  background: rgba(210, 160, 0, 0.12);
}
.contract-heading__identity > .q-btn {
  flex-shrink: 0;
  white-space: nowrap;
}
@media (max-width: 750px) {
  .contract-workspace--open .contract-heading__identity {
    flex-wrap: wrap;
  }
  .contract-workspace--open .contract-heading__identity > .q-btn {
    flex-basis: 100%;
    justify-content: flex-start;
  }
  .contract-title-line {
    flex: 1;
  }
}
.contract-participant-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}
.contract-participant-details {
  flex: 1;
  min-width: 0;
}
.contract-participant-details img {
  order: -1;
  margin-right: 6px;
}
.contract-participant-table {
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.04);
}
.contract-participant-table :deep(th) {
  text-transform: uppercase;
  font-size: 10px;
  letter-spacing: 0.04em;
}
.contract-participant-table :deep(td) {
  font-size: 11px;
}
.contract-participant-table :deep(.contract-participant-actions) {
  margin: 0;
  justify-content: flex-end;
  flex-wrap: nowrap;
}
.contract-participant-identity {
  display: flex;
  align-items: center;
  gap: 8px;
}
.contract-participant-identity img {
  padding: 5px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  box-sizing: content-box;
}
.contract-participant-identity strong,
.contract-participant-identity small {
  display: block;
}
.contract-summary__group {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.contract-summary__group:first-child,
.contract-summary__group:nth-child(4) {
  grid-template-columns: 1fr;
}
.contract-summary__group:nth-child(2) > :first-child {
  grid-column: 1/-1;
}
.contract-term :deep(.q-field__control),
.contract-term :deep(.q-field__marginal) {
  height: 36px;
  min-height: 36px;
  background: #ffffff0d;
}
.contract-term :deep(.q-field__native) {
  min-height: 36px;
}
.contract-row :deep(.q-field--dense:not(.q-textarea) .q-field__control),
.contract-row :deep(.q-field__marginal) {
  height: 44px;
  min-height: 44px;
}
.contract-row .contract-term :deep(.q-field--dense .q-field__control),
.contract-row .contract-term :deep(.q-field--dense .q-field__marginal) {
  height: 36px;
  min-height: 36px;
}
.contract-workspace :deep(input[type='date']) {
  color-scheme: dark;
}
.contract-workspace :deep(input::placeholder) {
  color: #ffffff99;
  opacity: 1;
}
.contract-end .contract-end__clock {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex: 0 0 40px;
  border: 1px solid white;
  border-radius: 50%;
  margin: 0;
}
.contract-end small {
  color: white;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 12px;
}
.contract-end strong {
  font-size: 18px;
}
.contract-end > span:last-child {
  color: white;
}
.contract-operational-title,
.contract-participant-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
}
.contract-operational-title img {
  width: 20px;
  height: 20px;
}
.contract-view-toggle {
  display: flex;
  align-items: center;
  width: 68px;
  height: 40px;
  padding: 3px;
  background: #ffffff0d;
  border: 1px solid #ffffff1f;
  border-radius: 10px;
}
.contract-view-toggle button {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  padding: 4px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
  opacity: 0.6;
}
.contract-view-toggle button[aria-pressed='true'] {
  border-color: #ffffff33;
  background: #ffffff0d;
  opacity: 1;
}
.contract-view-toggle img {
  filter: brightness(0) invert(1);
  width: 18px;
  height: 18px;
}
.contract-participant-identity > img {
  box-sizing: border-box;
  border: 1px solid white;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  padding: 6px;
}
.contract-participant-actions :deep(.q-btn) {
  min-height: 24px;
}
.contract-participant-table :deep(td) {
  height: 48px;
  padding: 8px;
}
.contract-toolbar :deep(.q-btn) {
  min-height: 32px;
}
.contract-toolbar :deep(.q-btn:last-child) {
  margin-left: auto;
}
.contract-engine-icon {
  margin-right: 12px;
  display: grid;
  place-items: center;
  flex: 0 0 30px;
  width: 30px;
  height: 30px;
  border: 1px solid #ffffff33;
  border-radius: 4px;
  background: linear-gradient(90deg, #ffffff14, #ffffff08, #ffffff12);
}
.contract-engine-icon img {
  width: 16px;
  height: 16px;
}
.contract-currency-badge {
  display: inline-flex;
  justify-self: start;
  border: 1px solid #ffffff33;
  border-radius: 6px;
  padding: 3px 8px;
  background: #ffffff0d;
}
</style>

<style scoped>
.contract-pending {
  border: 1px solid;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 24px;
  color: #fff;
}
.contract-pending--negative {
  border-color: #ffb4ab;
  background: #ff74742b;
}
.contract-pending--warning {
  border-color: #ffd568;
  background: #ffd56826;
}
.contract-pending p {
  margin: 4px 0 8px;
  color: #ffffffb8;
}
.contract-pending ul {
  margin: 0;
  padding-left: 24px;
}
.contract-pending li {
  margin: 4px 0;
}
.contract-pending footer,
.contract-optional-dialog footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 16px;
  flex-wrap: wrap;
}
.contract-optional-dialog {
  width: 512px;
  max-width: calc(100vw - 32px);
  padding: 24px;
  border: 1px solid #ffffff1f;
  border-radius: 12px;
  background: linear-gradient(150deg, #ffffff0a, #00000029), #18212e;
  color: #fff;
  backdrop-filter: blur(20px);
}
.contract-optional-dialog h2 {
  font-size: 14px;
  text-transform: uppercase;
  font-weight: 700;
  margin: 0 0 16px;
}
.contract-optional-dialog p {
  font-size: 12px;
  color: #ffffffb8;
}
.contract-toolbar {
  gap: 8px !important;
}
.contract-toolbar :deep(.q-btn) {
  padding: 8px 10px !important;
}
.contract-toolbar :deep(.q-btn__content) {
  gap: 8px;
}
.contract-toolbar img {
  order: -1;
  width: 16px;
  height: 16px;
  margin: 0;
}
.contract-row :deep(.q-field__control) {
  height: 44px;
  min-height: 44px;
}
.contract-row :deep(.q-field__marginal) {
  height: 44px;
}
.contract-row :deep(.LabelForm) {
  min-width: 0;
}
.contract-pending--warning ~ :deep(.q-field--error .q-field__control:before) {
  border-color: #ffd568;
}
</style>

<style scoped>
.contract-row :deep(.LabelForm) {
  display: flex !important;
  flex-direction: column;
  gap: 8px !important;
  align-self: start;
}
.contract-row :deep(.LabelForm > span) {
  flex: none;
  min-height: 20px;
}
.contract-panel--warning :deep(.q-field--error .q-field__control:before) {
  border-color: #ffd568;
}
.contract-panel--warning :deep(.q-field__messages) {
  color: #ffd568;
}
</style>
