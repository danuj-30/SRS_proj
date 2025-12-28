import React from 'react';
import { Route, Switch } from 'react-router-dom';
import OrderList from './components/OrderList';
import AddOrder from './components/AddOrder';
import OrderDetails from './components/OrderDetails';
import OrderStatus from './components/OrderStatus';
import './GlobalStyles.css';

function App() {
  return (
    <Switch>
      <Route exact path="/" component={OrderList} />
      <Route path="/add-order" component={AddOrder} />
      <Route path="/order-status/:id" component={OrderStatus} />
      <Route path="/order/:id" component={OrderDetails} />
    </Switch>
  );
}

export default App;