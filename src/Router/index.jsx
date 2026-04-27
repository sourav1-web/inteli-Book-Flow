import React from "react";
import { useSelector } from "react-redux";
import { Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import BlankLayout from "../layout/BlankLayout";
import NotFound from "@/pages/error/NotFound";
import Unauthorized from "@/pages/error/Unauthorized";
import FirstDashboard from "@/pages/dashboard/dummyDashboard/FirstDashboard";
import Loader1 from "@/components/custom/Loader1";
import { LoginPage2 } from "@/auth/LoginPage2";
import BindingList from "@/pages/master/bookBinding/list";
import DepartmentList from "@/pages/master/department/list";
import SessionList from "@/pages/master/session/list";
import BookTitleList from "@/pages/master/bookTitle/list";
import BookSizeList from "@/pages/master/bookSize/list";
import BookFormatList from "@/pages/master/bookFormat/list";
import BookColorList from "@/pages/master/bookColor/list";
import SubjectList from "@/pages/master/subject/list";
import ClassList from "@/pages/master/class/list";
import MaterialList from "@/pages/material/list";
import UserList from "@/pages/users/list";
import BookList from "@/pages/books/list";
import PrinterList from "@/pages/printers/list";
import RateCardList from "@/pages/master/ratecCards/list";
import PrintingOrderList from "@/pages/printingOrder/list";
const routelist = [
  {
    path: "/",
    title: "login",
    element: <LoginPage2 />,
    permission: [],
    isProtected: false,
  },
  {
    path: "/dashboard",
    title: "dashboard",
    element: <FirstDashboard />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/master/book-binding",
    title: "binding",
    element: <BindingList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/master/department",
    title: "department",
    element: <DepartmentList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/master/session",
    title: "session",
    element: <SessionList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/master/book-title",
    title: "book-title",
    element: <BookTitleList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/master/book-size",
    title: "book-size",
    element: <BookSizeList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/master/book-format",
    title: "book-format",
    element: <BookFormatList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/master/book-color",
    title: "book-color",
    element: <BookColorList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/master/subject",
    title: "subject",
    element: <SubjectList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/master/class",
    title: "class",
    element: <ClassList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/master/rate-cards",
    title: "rate-cards",
    element: <RateCardList/>,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/materials",
    title: "materials",
    element: <MaterialList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/users",
    title: "users",
    element: <UserList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/books",
    title: "books",
    element: <BookList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/printers",
    title: "printers",
    element: <PrinterList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/printing-orders",
    title: "printing-order",
    element: <PrintingOrderList />,
    permission: ["super_admin"],
    isProtected: true,
  },
  {
    path: "/lifting-orders",
    title: "lifting-order",
    element: <PrintingOrderList />,
    permission: ["super_admin"],
    isProtected: true,
  },
];
const Router = () => {
  const loading = useSelector((state) => state.auth.loader);
  const userdata = useSelector((state) => state.auth.user);

  const handleProtectedRoute = (route) => {
    if (!userdata) {
      return <Navigate to="/" />;
    }
    if (!route.permission.includes(userdata?.role?.toLowerCase())) {
      return <Unauthorized />;
    }
    return route.element;
  };

  const handlePublicRoute = (route) => {
    if (userdata) {
      return <Navigate to="/dashboard" />;
    }
    return route.element;
  };

  const renderRoutes = (routes, isChildElement = false) =>
    routes.map((item) => {
      let element;

      if (isChildElement) {
        element = item.element;
      } else {
        element = item.isProtected ? (
          item?.isFullLayOut ? (
            <BlankLayout title={item?.title}>
              {handleProtectedRoute(item)}
            </BlankLayout>
          ) : (
            <AppLayout title={item.title}>
              {handleProtectedRoute(item)}
            </AppLayout>
          )
        ) : (
          <BlankLayout title={item.title}>
            {handlePublicRoute(item)}
          </BlankLayout>
        );
      }

      return (
        <Route key={item.path} path={item.path} element={element}>
          {item?.children &&
            renderRoutes(
              item.children.map((child) => ({
                ...child,
                isProtected: item.isProtected,
                accessRole: item.accessRole,
              })),
              true,
            )}
        </Route>
      );
    });
  if (loading) {
    return <Loader1 />;
  }
  return (
    <Routes>
      {renderRoutes(routelist)}
      <Route path="*" element={<NotFound />} />
      {/* <Route path="/login1" element={<LoginoPage1 />} />
      <Route path="/login2" element={<LoginPage2 />} /> */}
    </Routes>
  );
};

export default Router;
