import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { LocationProvider } from './providers/LocationProvider.jsx'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import ErrorPage from './pages/error.jsx'
import LocationPage, {loader as locationLoader} from './pages/location.jsx'
import NewLocation, {action as newLocationAction} from './components/NewLocation.jsx'
import CreateSpace, {loader as spaceCreateLoader, action as spaceCreateAction} from './components/CreateSpace.jsx'
import SpaceView, {loader as spaceViewLoader} from './pages/space.jsx'
import InspectionTargetView, {loader as inspectionTargetViewLoader} from './components/InspectionTargetView.jsx'
import CreateInspectionTarget, {loader as createInspectionTargetLoader, action as createInspectionTargetAction} from './components/CreateInspectionTarget.jsx'
import CreateInspection, {loader as createInspectionLoader, action as createInspectionAction} from './components/CreateInspection.jsx'
import Inspection, {loader as inspectionLoader, action as inspectionAction} from './components/Inspection.jsx'
import Root from './routes/root.jsx'
import Locations, {loader as locationsLoader} from './pages/Locations.jsx'
import CreateInstruction, {action as createInstructionAction} from './components/CreateInstruction'

const router = createBrowserRouter([
  {
    path:"/",
    element: <Root></Root>,
    children:[  {
      path: "/locations",
      element: <Locations></Locations>,
      loader: locationsLoader,
      errorElement: <ErrorPage></ErrorPage>,
    },
    {
      path: "/locations/:locationId",
      element: <LocationPage></LocationPage>, 
      loader: locationLoader
    },
    {
      path: "/locations/:locationId/create_space",
      element: <CreateSpace></CreateSpace>,
      loader: spaceCreateLoader,
      action: spaceCreateAction
    },
    {
      path: "/create_location",
      element: <NewLocation></NewLocation>,
      action: newLocationAction
    },
    {
      path: "/space/:spaceId",
      element: <SpaceView></SpaceView>,
      loader: spaceViewLoader,
      children: [
        {
          path: "/space/:spaceId/inspection/create",
          element: <CreateInspection></CreateInspection>,
          loader: createInspectionLoader,
          action: createInspectionAction
        }
      ]
    },
    {
      path: "/space/:spaceId/target/:targetId",
      element: <InspectionTargetView></InspectionTargetView>,
      loader: inspectionTargetViewLoader
    },
    {
      path: "/space/:spaceId/target/:targetId/instruction",
      element: <CreateInstruction></CreateInstruction>,
      action: createInstructionAction
    },
    {
      path: "/space/:spaceId/target/create",
      element: <CreateInspectionTarget></CreateInspectionTarget>,
      loader: createInspectionTargetLoader,
      action: createInspectionTargetAction
    },
    {
      path: "/inspection/:inspectionId",
      element: <Inspection></Inspection>,
      loader: inspectionLoader,
      action: inspectionAction
    }]
  },

])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LocationProvider>

    <RouterProvider router={router}></RouterProvider>
    
    </LocationProvider>
  </React.StrictMode>,
)
