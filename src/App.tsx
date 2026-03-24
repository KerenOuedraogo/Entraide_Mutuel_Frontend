

import { BrowserRouter } from 'react-router-dom';
import { AuthProvider, useAuthContext } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import AppRoutes from './routes/AppRoutes';
import { Toaster } from 'react-hot-toast';



function App() {
  return (
    // <Router>
    //   <Routes>
    //     <Route path='/' element={<PageCategorie />} />
    //     <Route path='/service' element={<PagesService />} />

    //   </Routes>
    // </Router>

    // <RouterProvider router={AppRoutes}/>
    <>
    
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <Toaster position="top-right" reverseOrder={false}/>
            <MainApp/>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
    </>
    

  )
}

function MainApp() {
  const { isLoadingAuth } = useAuthContext();
  if (isLoadingAuth){
    return(
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent"></div>
      </div>
    )
  }

  return <AppRoutes/>;
}

export default App;