import './App.css'
import "./index.css";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center gap-10 p-10">
      <Card />
      <Button />
      <Form />
    </div>
  );
};

export default App;
