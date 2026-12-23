import { BrowserRouter, Route, Routes } from 'react-router'
import { Layout } from './layout/Layout'
import { HomePage } from './pages/home/HomePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
