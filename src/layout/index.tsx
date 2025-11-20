import Home from '../Views/TodoList';
import { Tabs } from 'antd';
import type { TabsProps } from 'antd';
import { Link } from 'react-router';
import './index.css'

const onChange = (key: string) => {
  console.log(key);
};


const items: TabsProps['items'] = [
  {
    key: '1',
    label: 'Tab 1',
    children: <Home />,
  },
  {
    key: '2',
    label: 'Tab 2',
    children: 'Content of Tab Pane 2',
  },
  {
    key: '3',
    label: 'Tab 3',
    children: 'Content of Tab Pane 3',
  },
];




export default function Layout() {
  return (
    <div className='main'>
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </div>
  )
}