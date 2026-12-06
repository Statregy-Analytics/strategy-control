const routes = [
  {
    path: '/dashboard',
    component: () => import('layouts/MainLayout.vue'),
    props: true,
    meta: {
      requiresAuth: true,
      painel: 'Painel de Dados',
    },
    children: [
      {
        path: '/logics',
        name: 'Lógicas',
        meta: { requiresAdmin: true },
        component: () => import('pages/Workspaces/AdminWorkspacePage.vue'),
        props: { module: 'logic' },
      },
      {
        path: '/credit',
        name: 'Crédito',
        meta: { requiresAdmin: true },
        component: () => import('pages/Workspaces/AdminWorkspacePage.vue'),
        props: { module: 'credit' },
      },
      {
        path: '/communications',
        name: 'Comunicados',
        meta: { requiresAdmin: true },
        component: () => import('pages/Workspaces/AdminWorkspacePage.vue'),
        props: { module: 'communication' },
      },
      {
        path: '/settings/audit',
        name: 'Auditoria',
        meta: { requiresAdmin: true },
        component: () => import('pages/Settings/AuditPage.vue'),
      },
      {
        path: '',
        redirect: { name: 'Clientes' },
      },
      {
        path: '/transaction',
        name: 'Transações',
        component: () => import('pages/TransctionPage.vue'),
      },
      {
        path: '/contracts',
        // component: () => import('layouts/ContractLayout.vue'), // (opcional)
        children: [
          {
            path: '',
            name: 'contracts',
            component: () => import('pages/Contracts/ContractsPage.vue'),
          },
          {
            path: 'logic',
            name: 'contracts.logic',
            redirect: '/logics',
          },
          {
            path: 'dividends',
            name: 'contracts.dividends',
            redirect: '/logics',
          },
        ],
      },
      {
        path: '/dataManagement',
        // component: () => import('layouts/ContractLayout.vue'), // (opcional)
        children: [
          {
            path: '',
            name: 'Clientes',
            component: () => import('pages/DataManagement/ClientsPage.vue'),
          },
          {
            path: 'forms',
            name: 'Formulários',
            component: () => import('pages/DataManagement/DataIntakePage.vue'),
          },
          {
            path: 'clients/:id',
            name: 'ClienteDetalhe',
            component: () => import('pages/DataManagement/ClientDetailPage.vue'),
          },
          {
            path: 'assessores',
            name: 'Assessores',
            component: () => import('pages/DataManagement/AdvisorsPage.vue'),
          },
          {
            path: 'leads',
            name: 'Leads',
            component: () => import('pages/DataManagement/LeadPage.vue'),
          },
          {
            path: 'banks',
            name: 'Bancos',
            component: () => import('pages/DataManagement/BanksPage.vue'),
          },
          {
            path: 'document-settings',
            name: 'Configuração documental',
            component: () => import('pages/DataManagement/DocumentSettingsPage.vue'),
          },
        ],
      },
    ],
  },

  {
    path: '/edit-lp',
    component: () => import('layouts/MainLayout.vue'),
    props: true,
    meta: {
      requiresAuth: true,
      painel: 'Edição de LP',
      requiresAdmin: true,
    },
    children: [
      {
        path: '',
        name: 'Edição de LP',
        component: () => import('pages/LandingPage/EditLandingPage.vue'),
      },
    ],
  },

  {
    path: '/landing-page',
    name: 'Seleção administrativa',
    component: () => import('pages/Authentication/SystemSelectionPage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true },
  },
  {
    path: '/',
    name: 'Selected',
    component: () => import('pages/Authentication/SystemSelectionPage.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/auth',
    component: () => import('../views/AuthView.vue'),
    props: true,
    children: [
      {
        path: '',
        name: 'Auth',
        component: () => import('pages/Authentication/AuthPage.vue'),
        props: true,
        query: {
          email: null,
          token: null,
          register: false,
        },
      },
      {
        path: 'register',
        name: 'Register',
        component: () => import('pages/Authentication/RegisterPage.vue'),
        props: true,
      },
      {
        path: 'token-validation',
        name: 'TokenValidation',
        component: () => import('pages/Authentication/TokenValidationPage.vue'),
        props: true,
        query: {
          email: null,
        },
      },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

if (import.meta.env?.DEV)
  routes.unshift(
    { path: '/dev/qa-06-crypto', component: () => import('../dev/CryptoDecemberVisual.vue') },
    { path: '/dev/qa-eric-04', component: () => import('../dev/EricDecemberVisual.vue') },
    { path: '/dev/visual-lg07', component: () => import('../dev/LogicVisual.vue') },
    {
      path: '/dev/visual-co06',
      component: () => import('layouts/MainLayout.vue'),
      children: [{ path: '', component: () => import('../dev/PublicationVisual.vue') }],
    },
  )
export default routes
