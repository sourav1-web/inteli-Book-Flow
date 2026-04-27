import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setUser, startLoading, stopLoading } from "./store/AuthSlice";
import Router from "./Router";
import { whoami } from "./service/authService";
// import { createSocket, disConnectSocket } from "./websocket/main";
function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    const checkAuth = () => {
      dispatch(startLoading());
      whoami()
        .then((res) => {
          dispatch(setUser(res?.data?.data || null));
          // createSocket()
        })
        .catch((err) => {
          console.log(err);
          localStorage.removeItem("TOKEN");
          navigate("/");
        })
        .finally(() => {
          dispatch(stopLoading());
        });
    };
    checkAuth();
    //  return () => {
    //   disConnectSocket();
    // };
  }, []);

  return <Router />;
}

export default App;
