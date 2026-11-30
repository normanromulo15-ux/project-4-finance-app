import { redirect } from "react-router";
import { checkAuthentication } from "../../services/app.js";

export default async function authLoader() {
  try {
    await checkAuthentication();
    return;
  } catch (error) {
    console.error(error.message);
    return redirect("/login");
  }
}
