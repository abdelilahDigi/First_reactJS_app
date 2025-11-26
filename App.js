import Header from "./header";
import Post from "./post";
import Menu from "./menu";
import Btn from "./btn";
import "./App.css";
export default function App() {
  return (
    <div className="container">
      <div className="title">
        <Header />
      </div>
      <div className="main">
        <div className="posts">
          <div className={"postSection"}>
            <Post />
          </div>
          <div className={"postSection"}>
            <Post />
          </div>
          <div className={"postSection"}>
            <Post />
          </div>
          <div className={"postSection"}>
            <Post />
          </div>
          <div className={"postSection"}>
            <Post />
          </div>
          <div className={"postSection"}>
            <Post />
          </div>
          <div className={"postSection"}>
            <Post />
          </div>
          <div className={"postSection"}>
            <Post />
          </div>
          <div className={"postSection"}>
            <Post />
          </div>
          <div className={"postSection"}>
            <Post />
          </div>
          <div className={"postSection"}>
            <Post />
          </div>
          <div className={"postSection"}>
            <Post />
          </div>
          <div className={"postSection"}>
            <Post />
          </div>
        </div>
        <div className="menu">
          <div className="menuClass">
            <Menu />
          </div>
          <div className="menuClass">
            <Menu />
          </div>
          <div className="menuClass">
            <Menu />
          </div>
          <div className="menuClass">
            <Menu />
          </div>
          <div className="menuClass">
            <Menu />
          </div>
          <div className="menuClass">
            <Menu />
          </div>
          <div className="menuClass">
            <Btn />
          </div>
        </div>
      </div>
    </div>
  );
}
