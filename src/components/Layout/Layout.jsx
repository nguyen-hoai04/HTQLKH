import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

const css = `
  .layout-shell {
    display: flex;
    height: 100vh;
    overflow: hidden;
    background: var(--bg);
  }

  .layout-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
    overflow: hidden;
  }

  .layout-content {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
  }
`

export default function Layout() {
  return (
    <>
      <style>{css}</style>
      <div className="layout-shell">
        <Sidebar />
        <div className="layout-main">
          <Header />
          <main className="layout-content">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  )
}
