import { React } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import "./App.css";
import AllPosts from "./pages/AllPosts";
import MyPosts from "./pages/MyPosts";
import { useAuth } from "./context/AuthContext";

function App({ postService }) {
  const history = useNavigate();
  const { user, logOut } = useAuth();

  const onAllPosts = () => {
    history("/");
  };

  const onMyPosts = () => {
    if (user?.userid) {
      history(`/${user.userid}`);
    }
  };

  const onLogout = () => {
    if (window.confirm("로그아웃을 하시겠습니까?")) {
      logOut();
      history("/");
    }
  };

  return (
    <div className="app">
      {user && (
        <Header
          userid={user.userid}
          onLogOut={onLogout}
          onAllPosts={onAllPosts}
          onMyPosts={onMyPosts}
        />
      )}
      <Routes>
        (
        <>
          <Route
            exact
            path="/"
            element={<AllPosts postService={postService} />}
          ></Route>
          <Route
            exact
            path="/:userid"
            element={<MyPosts postService={postService} />}
          ></Route>
        </>
        )
      </Routes>
    </div>
  );
}

export default App;
