import React from 'react'
import AppRoute from './AppRoute'
import { JobProvider } from './context/JobContext'

const App = () => {
  return (
    <JobProvider>
      <AppRoute />
    </JobProvider>
  )
}

export default App
