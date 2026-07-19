import { Route, Routes } from "react-router-dom"
import Layout from "./Layout"
import Dashboard from "./Dashboard"
import Activity from "./Activity"
import Profile from "./Profile"
import { useAppContext } from "../context/AppContext"
import Login from "./Login"
import Loading from "../components/Loading"
import Onboarding from "./Onboarding"

const App = () => {
  const {user, isUserFetched, onboardingCompleted} = useAppContext();
  if(!user){
    return isUserFetched ? <Login /> : <Loading />
  }

  if(!onboardingCompleted){
    return <Onboarding />
  }
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="activity" element={<Activity />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </>
  )
}

export default App