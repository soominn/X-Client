import {
  createContext,
  createRef,
  useCallback,
  useContext,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import Header from "../components/Header";
import Login from "../pages/Login";

// 전역 인증 저장소
const AuthContext = createContext({});
// 외부에서 토큰 접근
const contextRef = createRef();

export function AuthProvider({ authService, authErrorEventBus, children }) {
  // 로그인 사용자 상태 저장
  const [user, setUser] = useState(undefined);
  // 토큰을 외부에서 꺼냄
  useImperativeHandle(contextRef, () => (user ? user.token : undefined));
  // 인증 에러 발생 시 자동으로 로그아웃
  useEffect(() => {
    authErrorEventBus.listen((err) => {
      console.log(err);
      setUser(undefined);
    });
  }, [authErrorEventBus]);

  // 새로고침 또는 내 정보 요청시 로그인 유지 확인
  useEffect(() => {
    authService
      .me()
      .then((user) => {
        if (user) {
          setUser(user);
        }
      })
      .catch((error) => {
        // 401 에러는 정상적인 상황(로그인하지 않은 상태)이므로 조용히 처리
        if (error.message !== "인증 에러") {
          console.error(error);
        }
      });
  }, [authService]);

  const signUp = useCallback(
    async (userid, password, name, email, url) => {
      await authService.signup(userid, password, name, email, url);
      const user = await authService.me();
      if (user) {
        setUser(user);
      }
    },
    [authService]
  );

  const logIn = useCallback(
    async (userid, password) => {
      await authService.login(userid, password);
      const user = await authService.me();
      if (user) {
        setUser(user);
      }
    },
    [authService]
  );

  const logOut = useCallback(
    async () => authService.logout().then(() => setUser(undefined)),
    [authService]
  );

  // useMemo 제거하고 직접 객체 전달 - user 변경 시 자동으로 리렌더링
  const context = { user, signUp, logIn, logOut };

  return (
    <AuthContext.Provider value={context}>
      {user ? (
        children
      ) : (
        <div className="app">
          <Header />
          <Login onSignUp={signUp} onLogin={logIn} />
        </div>
      )}
    </AuthContext.Provider>
  );
}

export class AuthErrorEventBus {
  listen(callback) {
    this.callback = callback;
  }
  notify(error) {
    this.callback(error);
  }
}

export default AuthContext;
export const useAuth = () => useContext(AuthContext);
export const fetchToken = () => contextRef.current;

