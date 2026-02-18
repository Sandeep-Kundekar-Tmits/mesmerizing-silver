"use client"
import "./globals.css";
import Header from "../../components/Header/Header";
import '@fortawesome/fontawesome-free/css/all.min.css'
import "../../public/assets/scss/app.scss";
import Footer from "../../components/Footer/Footer";
import { usePathname, useRouter } from "next/navigation";
import { ToastContainer, toast } from 'react-toastify';
import { Suspense, useEffect } from "react";
import { Provider } from "react-redux"
import store from "../../store/store";
import { initializeDeviceId } from "@/utilities/DeviceId";
import UnderConstructionPage from "../../components/UnderConstructionPage";
import { useDispatch, useSelector } from 'react-redux';
export default function RootLayout({ children }) {



  let isUnder_Contruction = false
  let router = useRouter()
  useEffect(() => {
    // generated the device Id
    const deviceId = initializeDeviceId();
  }, []);


  const routePath = usePathname();
  const authRoutes = ["/checkout", "/profile", "/manage-orders", "/address", "/checkout"];
  useEffect(() => {
    const isLoggedIn = JSON.parse(localStorage.getItem("customer_token"));
    const currentPath = window.location.pathname + window.location.search;

    // List of paths we don't want to store
    const excludedPaths = ["/signin", "/signup", "/forgot-password"];

    // Store current path if it's not in excluded list
    if (currentPath && !excludedPaths.some(path => currentPath.startsWith(path))) {
      sessionStorage.setItem("prevPath", currentPath);
    }

    // Redirect check
    if (!isLoggedIn && authRoutes.some(route => routePath?.startsWith(route))) {
      router.push("/signin");
    }
  }, [routePath]);


  if (routePath?.includes("/ms-admin")) {
    return (
      <html lang="en">
        <head>
          <link href="https://fonts.googleapis.com/css2?family=El+Messiri:wght@400..700&family=Figtree:ital,wght@0,300..900;1,300..900&display=swap" rel="stylesheet" />
        </head>
        <body style={{ fontFamily: '"El Messiri", sans-serif' }}>
          <div style={{ minHeight: "100vh" }}>
            <ToastContainer
              position="bottom-center"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick={false}
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />
            {children}
          </div>
        </body>
      </html>
    );
  }

  return (
    <html lang="en">
      <head>
        <title>Mesmerizing Silver</title>
        <link href="https://fonts.googleapis.com/css2?family=El+Messiri:wght@400..700&family=Figtree:ital,wght@0,300..900;1,300..900&display=swap" rel="stylesheet" />
        <style jsx global>{`
  /* Base style (mobile-first) */
  // .contentArea {
  //   padding-top: 7rem!important; /* Default for mobile */
  //   padding-bottom: 0;
  //   margin-bottom: 0;
  // }

  // /* Medium screens (tablets, 768px and up) */
  // @media (min-width: 768px) {
  //   .contentArea {
  //     padding-top: 6.6rem !important;
  //   }
  // }

  // /* Large screens (desktops, 1024px and up) */
  // @media (min-width: 1024px) {
  //   .contentArea {
  //     padding-top: 7.2rem!important;
  //   }
  // }

  // /* Extra-large screens (1200px and up) */
  // @media (min-width: 1200px) {
  //   .contentArea {
  //     padding-top: 7.8rem!important;
  //   }
  // }
`}</style>
      </head>
      <body style={{ fontFamily: '"El Messiri", sans-serif' }}>
        <div className="bg_cls">
          {
            isUnder_Contruction ? <UnderConstructionPage /> : <Provider store={store}>
              <Header />
              <div className="contentArea" style={{
                // minHeight: "100vh",
                // paddingTop: "7.9rem",
                paddingBottom: "0px",
                marginBottom: "0px",
              }}>
                {/* <Suspense fallback={<div>Loading...</div>}> */}
                <ToastContainer
                  position="bottom-center"
                  autoClose={5000}
                  hideProgressBar={false}
                  newestOnTop={false}
                  closeOnClick={false}
                  rtl={false}
                  pauseOnFocusLoss
                  draggable
                  pauseOnHover
                  theme="light"
                />
                {children}
                {/* </Suspense> */}
              </div>
              <Footer />
            </Provider>
          }

        </div>
      </body>
    </html>
  );
}