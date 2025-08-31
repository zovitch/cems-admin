/**
 * App.jsx - Main application component for CEMS Admin Panel
 *
 * This file configures and renders the React Admin application with:
 * - Authentication using a custom authProvider
 * - Data provider connected to Loopback 4 backend API
 * - Internationalization support for English, French, and Chinese
 * - Custom layout and theme
 * - Permission-based access control for different user roles (Admin, Engineer, Methods)
 * - Multiple resources representing different entities in the system:
 *   - R3s, Buildings, Fixtures, Fixture Status, Fixture Status Updates
 *   - Machines, Categories, Manufacturers, Uptimes
 *   - Various code types (Failure, Repair, Analysis )
 *   - Locations, Profiles
 *
 * The application adapts UI components based on user permissions and selected locale.
 */

import {
  Admin,
  Resource,
  useLocaleState,
  resolveBrowserLocale,
} from 'react-admin'

// to use with loopback4 back-end
import lb4Provider from 'react-admin-lb4'
import { authProvider, httpClient } from './Auth'

import polyglotI18nProvider from 'ra-i18n-polyglot'
import englishMessages from 'ra-language-english'
import frenchMessages from 'ra-language-french'
import chineseMessages from 'ra-language-chinese'

// translations for domain ressources
import { en, fr, cn } from './locales/'

import { MyLayout } from './layout/MyLayout'
import { cemsTheme } from './layout/cemsTheme'

const messages = {
  fr: { ...frenchMessages, ...fr },
  en: { ...englishMessages, ...en },
  cn: { ...chineseMessages, ...cn },
}

const i18nProvider = polyglotI18nProvider(
  (locale) => (messages[locale] ? messages[locale] : messages.en),
  resolveBrowserLocale('en'),
  {
    allowMissing: false,
  },
)

// MUI icons
import CategoryIcon from '@mui/icons-material/Category'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter'
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing'
import BuildCircleIcon from '@mui/icons-material/BuildCircle'
import FactoryIcon from '@mui/icons-material/Factory'
import CodeIcon from '@mui/icons-material/Code'
import WindowIcon from '@mui/icons-material/Window'
import QueryStatsIcon from '@mui/icons-material/QueryStats'
import ArchitectureIcon from '@mui/icons-material/Architecture'

// import components
import {
  FixtureList,
  FixtureEdit,
  FixtureCreate,
  FixtureShow,
} from './components/Fixture/'

import {
  FixtureStatusUpdateList,
  FixtureStatusUpdateEdit,
  FixtureStatusUpdateCreate,
  FixtureStatusUpdateShow,
} from './components/FixtureStatusUpdate/'

import {
  CategoryList,
  CategoryCreate,
  CategoryEdit,
  CategoryShow,
} from './components/Category'

import {
  UptimeList,
  UptimeCreate,
  UptimeEdit,
  UptimeShow,
} from './components/Uptime'

import {
  LocationList,
  LocationEdit,
  LocationCreate,
  LocationShow,
} from './components/Location'

import {
  MachineList,
  MachineCreate,
  MachineEdit,
  MachineShow,
} from './components/Machine/'

import {
  ManufacturerList,
  ManufacturerCreate,
  ManufacturerEdit,
  ManufacturerShow,
} from './components/Manufacturer'

import {
  ProfileList,
  ProfileEdit,
  ProfileCreate,
  ProfileShow,
} from './components/Profile'

import { R3Create, R3Edit, R3List, R3Show } from './components/R3'

import {
  BuildingCreate,
  BuildingEdit,
  BuildingList,
  BuildingShow,
} from './components/Building'

import {
  AnalysiscodeCreate,
  AnalysiscodeEdit,
  AnalysiscodeList,
  AnalysiscodeShow,
  FailurecodeCreate,
  FailurecodeEdit,
  FailurecodeList,
  FailurecodeShow,
  RepaircodeCreate,
  RepaircodeEdit,
  RepaircodeList,
  RepaircodeShow,
  FixtureStatusCreate,
  FixtureStatusEdit,
  FixtureStatusList,
  FixtureStatusShow,
} from './components/Codes'

function App() {
  const [locale] = useLocaleState()

  return (
    <Admin
      requireAuth
      dataProvider={lb4Provider(
        `${import.meta.env.VITE_APP_API_URL}`,
        httpClient,
      )}
      authProvider={authProvider}
      layout={MyLayout}
      theme={cemsTheme}
      i18nProvider={i18nProvider}
    >
      {(permissions) => (
        <>
          <Resource
            name='r3s'
            list={R3List}
            edit={R3Edit}
            create={R3Create}
            show={R3Show}
            icon={BuildCircleIcon}
          />
          <Resource
            name='buildings'
            list={BuildingList}
            edit={BuildingEdit}
            create={BuildingCreate}
            show={BuildingShow}
            icon={FactoryIcon}
          />
          <Resource
            name='fixtures'
            list={FixtureList}
            edit={FixtureEdit}
            create={FixtureCreate}
            show={FixtureShow}
            icon={ArchitectureIcon}
          />
          <Resource
            name='fixture-status-updates'
            list={
              permissions?.isAdmin || permissions?.isMethods
                ? FixtureStatusUpdateList
                : null
            }
            edit={permissions?.isAdmin && FixtureStatusUpdateEdit}
            create={permissions?.isAdmin && FixtureStatusUpdateCreate}
            show={permissions?.isAdmin && FixtureStatusUpdateShow}
          />

          <Resource
            name='uptimes'
            list={
              permissions?.isAdmin || permissions?.isEngineer
                ? UptimeList
                : null
            }
            edit={
              permissions?.isAdmin || permissions?.isEngineer
                ? UptimeEdit
                : null
            }
            create={
              permissions?.isAdmin || permissions?.isEngineer
                ? UptimeCreate
                : null
            }
            show={UptimeShow}
            icon={QueryStatsIcon}
          />
          <Resource
            name='machines'
            list={MachineList}
            edit={
              permissions?.isAdmin || permissions?.isEngineer
                ? MachineEdit
                : null
            }
            create={
              permissions?.isAdmin || permissions?.isEngineer
                ? MachineCreate
                : null
            }
            show={MachineShow}
            recordRepresentation={(record) =>
              locale === 'cn'
                ? `${record.machineNumber} ${record.designationCN}`
                : `${record.machineNumber} ${record.designation}`
            }
            icon={PrecisionManufacturingIcon}
          />
          <Resource
            name='categories'
            list={
              permissions?.isAdmin || permissions?.isEngineer
                ? CategoryList
                : null
            }
            edit={
              permissions?.isAdmin || permissions?.isEngineer
                ? CategoryEdit
                : null
            }
            create={permissions?.isAdmin ? CategoryCreate : null}
            show={CategoryShow}
            icon={CategoryIcon}
            recordRepresentation={(record) =>
              `${record.code} - ${record.description}`
            }
          />
          <Resource
            name='manufacturers'
            list={
              permissions?.isAdmin || permissions?.isEngineer
                ? ManufacturerList
                : null
            }
            edit={
              permissions?.isAdmin || permissions?.isEngineer
                ? ManufacturerEdit
                : null
            }
            create={
              permissions?.isAdmin || permissions?.isEngineer
                ? ManufacturerCreate
                : null
            }
            show={ManufacturerShow}
            icon={WindowIcon}
            recordRepresentation={(record) =>
              locale === 'cn' ? `${record.nameCN}` : `${record.name}`
            }
          />
          <Resource
            name='failurecodes'
            list={permissions?.isAdmin ? FailurecodeList : null}
            edit={
              permissions?.isAdmin || permissions?.isEngineer
                ? FailurecodeEdit
                : null
            }
            create={permissions?.isAdmin ? FailurecodeCreate : null}
            show={FailurecodeShow}
            icon={CodeIcon}
            recordRepresentation={(record) => `${record.code} - ${record.name}`}
          />
          <Resource
            name='repaircodes'
            list={permissions?.isAdmin ? RepaircodeList : null}
            edit={
              permissions?.isAdmin || permissions?.isEngineer
                ? RepaircodeEdit
                : null
            }
            create={permissions?.isAdmin ? RepaircodeCreate : null}
            show={RepaircodeShow}
            icon={CodeIcon}
            recordRepresentation={(record) => `${record.code} - ${record.name}`}
          />
          <Resource
            name='analysiscodes'
            list={permissions?.isAdmin ? AnalysiscodeList : null}
            edit={
              permissions?.isAdmin || permissions?.isEngineer
                ? AnalysiscodeEdit
                : null
            }
            create={permissions?.isAdmin ? AnalysiscodeCreate : null}
            show={AnalysiscodeShow}
            icon={CodeIcon}
            recordRepresentation={(record) => `${record.code} - ${record.name}`}
          />
          <Resource
            name='fixture-statuses'
            list={permissions?.isAdmin ? FixtureStatusList : null}
            edit={
              permissions?.isAdmin || permissions?.isEngineer
                ? FixtureStatusEdit
                : null
            }
            create={permissions?.isAdmin ? FixtureStatusCreate : null}
            show={FixtureStatusShow}
            icon={CodeIcon}
            recordRepresentation={(record) => `${record.code} - ${record.name}`}
          />
          <Resource
            name='locations'
            list={
              permissions?.isAdmin || permissions?.isEngineer
                ? LocationList
                : null
            }
            edit={
              permissions?.isAdmin || permissions?.isEngineer
                ? LocationEdit
                : null
            }
            create={
              permissions?.isAdmin || permissions?.isEngineer
                ? LocationCreate
                : null
            }
            show={LocationShow}
            icon={BusinessCenterIcon}
            recordRepresentation={(record) => `${record.name}`}
          />
          <Resource
            name='profiles'
            list={ProfileList}
            edit={ProfileEdit}
            create={permissions?.isAdmin ? ProfileCreate : null}
            show={ProfileShow}
            icon={AccountCircleIcon}
            recordRepresentation='name'
          />
        </>
      )}
    </Admin>
  )
}
export default App
