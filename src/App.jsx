//export отправить
//import принять
//Свои теги
import Card from "./Card";
import Header from "./Header";
import Footer from "./Footer";
export default function App() {
  return (
    <div>
      <Header></Header>
      <div className="cards">
        <Card
          img="./5090GPU.png"
          title={"Товар1"}
          text={"Текст1"}
          price={"Цена1"}
        ></Card>
        <Card title={"Товар2"} text={"Текст1"} price={"Цена1"}></Card>
        <Card title={"Товар3"} text={"Текст1"} price={"Цена1"}></Card>
        <Card title={"Товар4"} text={"Текст1"} price={"Цена4"}></Card>
        <Card title={"Товар1"} text={"Текст1"} price={"Цена5"}></Card>
        <Card title={"Товар1"} text={"Текст1"} price={"Цена6"}></Card>
      </div>
      <Footer></Footer>
    </div>
  );
}
