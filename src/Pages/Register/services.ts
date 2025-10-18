import { Dispatch } from "react";
import { AuthAction } from "../../Common/Contexts/Auth/AuthProvider";
import { mockUserService } from "../../Utils/mockStorage";

export const handleRegister = async (
  event: React.FormEvent,
  name: string,
  email: string,
  password: string,
  confirmPassword: string,
  phone: string,
  address: string,
  zipCode: string,
  cardId: number,
  setIsErrorVisible: React.Dispatch<React.SetStateAction<boolean>>,
  setErrorText: React.Dispatch<React.SetStateAction<string>>,
  navigate: (path: string) => void,
  dispatch: Dispatch<AuthAction>
) => {
  event.preventDefault();

  try {
    if (password !== confirmPassword) {
      throw new Error("Passwords do not match");
    }

    // Check if user already exists
    const existingUser = mockUserService.getByEmail(email);
    if (existingUser) {
      throw new Error("Email already registered");
    }

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Create new user
    const newUser = mockUserService.create({
      name,
      email: email.toLowerCase(),
      password,
      role: "Customer",
      phone,
      address,
      zipCode,
      cardId,
    });

    const data = {
      role: newUser.role,
      token: newUser.token,
    };

    localStorage.setItem("user", JSON.stringify(data.role));
    localStorage.setItem("token", JSON.stringify(data.token));
    localStorage.setItem("userId", JSON.stringify(newUser.userId));
    console.log("Registration successful:", data.role);

    dispatch({ type: "LOGIN", payload: data });

    navigate(`/${data.role}-profile`);
  } catch (error) {
    if (error instanceof Error) {
      setErrorText(error.message);
    } else {
      setErrorText("Could not register you, please try again later");
    }
    setIsErrorVisible(true);
  }
};
