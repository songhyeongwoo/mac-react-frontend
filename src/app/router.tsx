import { createBrowserRouter } from 'react-router-dom'
import { AcademyInfoPage } from '../pages/academy/AcademyInfoPage'
import { DataMethodPage } from '../pages/academy/DataMethodPage'
import { DataTypePage } from '../pages/academy/DataTypePage'
import { LoginPage } from '../pages/auth/LoginPage'
import { DataCheckPage } from '../pages/data-check/DataCheckPage'
import { DataEditorPage } from '../pages/data-editor/DataEditorPage'
import { DashboardPage } from '../pages/dashboard/DashboardPage'
import { LandingPage } from '../pages/landing/LandingPage'
import { ColumnMappingPage } from '../pages/upload/ColumnMappingPage'
import { FileUploadPage } from '../pages/upload/FileUploadPage'
import { NewVisualizationPage } from '../pages/visualization/NewVisualizationPage'
import { TutorialFirstChartPage } from '../pages/visualization/TutorialFirstChartPage'
import { ROUTES } from '../shared/constants/routes'

export const router = createBrowserRouter([
  { path: ROUTES.landing, element: <LandingPage /> },
  { path: ROUTES.login, element: <LoginPage /> },
  { path: ROUTES.dashboard, element: <DashboardPage /> },
  { path: ROUTES.newVisualization, element: <NewVisualizationPage /> },
  { path: ROUTES.tutorialFirstChart, element: <TutorialFirstChartPage /> },
  { path: ROUTES.dataCheck, element: <DataCheckPage /> },
  { path: ROUTES.dataEditor, element: <DataEditorPage /> },
  { path: ROUTES.academyInfo, element: <AcademyInfoPage /> },
  { path: ROUTES.academyDataMethod, element: <DataMethodPage /> },
  { path: ROUTES.academyDataType, element: <DataTypePage /> },
  { path: ROUTES.upload, element: <FileUploadPage /> },
  { path: ROUTES.uploadColumnMapping, element: <ColumnMappingPage /> },
])
