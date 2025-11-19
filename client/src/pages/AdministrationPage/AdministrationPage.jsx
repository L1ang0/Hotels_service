import "./style.css";
import React, {useState} from "react";
import SecondaryNavigationBar from "../../components/SecondaryNavigationBar/SecondaryNavigationBar";
import ClientsView from "./components/ClientsView/ClientsView";
import CategoriesView from "./components/CategoriesView/CategoriesView";
import RoomsView from "./components/RoomsView/RoomsView";
import RequestsView from "./components/RequestsView/RequestsView";
import OrdersView from "./components/OrdersView/OrdersView";
import Splitter from "../../components/Splitter/Splitter";

function AdministrationPage() {
    const views = new Map();
    views.set("Клиенты" , (<ClientsView/>));
    views.set("Категории" , (<CategoriesView/>));
    views.set("Номера" , (<RoomsView/>));
    views.set("Заявки" , (<RequestsView/>));
    views.set("Записи о брони" , (<OrdersView/>));
    

    const [activeView, setActiveView] = useState(null);

    return (
        <div>
            <SecondaryNavigationBar views={views} setView={setActiveView} activeView={activeView}/>
            <Splitter/>
            {views.get(activeView)}
        </div>
    );
}

export default AdministrationPage;