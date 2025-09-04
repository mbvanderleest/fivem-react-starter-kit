import ReactDOM from "react-dom/client";
import { RecoilRoot } from "recoil";
import "./index.css";
import KitReady from "./components/kitReady";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
	<RecoilRoot>
		<KitReady />
	</RecoilRoot>
);