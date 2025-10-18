import { Dispatch } from "react";
import { AuthAction } from "../../Common/Contexts/Auth/AuthProvider";
import { mockUserService } from "../../Utils/mockStorage";

export const handleLogin = async (
  event: React.FormEvent,
  email: string,
  password: string,
  setIsErrorVisible: React.Dispatch<React.SetStateAction<boolean>>,
  navigate: (path: string) => void,
  dispatch: Dispatch<AuthAction>
) => {
  event.preventDefault();
  
  try {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    // Authenticate user with mock service
    const user = mockUserService.authenticate(email, password);
    
    if (!user) {
      throw new Error("Login failed");
    }

    const data = {
      role: user.role,
      token: user.token,
    };

    console.log("Login successful:", data.token);

    localStorage.setItem("user", JSON.stringify(data.role));
    localStorage.setItem("token", JSON.stringify(data.token));
    localStorage.setItem("userId", JSON.stringify(user.userId));

    dispatch({ type: "LOGIN", payload: data });

    navigate(`/${data.role}-profile`);
  } catch {
    setIsErrorVisible(true);
  }
};
