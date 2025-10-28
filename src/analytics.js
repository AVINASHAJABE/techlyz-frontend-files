import ReactGA from "react-ga4";

export const initGA = () => {
  ReactGA.initialize("G-W72TC5J570");
};

export const logPageView = (path) => {
  ReactGA.send({ hitType: "pageview", page: path });
};