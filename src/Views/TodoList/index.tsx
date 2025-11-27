import React, { useState, useEffect, useMemo } from 'react';
import { Checkbox, Input, Button,message, Pagination } from 'antd';
import { useAppDispatch, useAppSelector } from '../../store/hook';
import { todoAdded } from '../../store/todos';
import type { CheckboxChangeEvent, CheckboxProps, InputProps, PaginationProps } from 'antd';
import './index.scss';
import { selectAbc } from '../../store/todos';
import { useSelector } from 'react-redux';

import type { TodoItemType as Item } from '../../store/todos';

type typeItem = 'all' | Item['status']

export default function Home() {
  const [ list, setList ] = useState<Item[]>([])
  const dispatch = useAppDispatch();
  const toDoList1 =  useSelector(state => state.todos.abc);

  // const [ showList, setShowList ] = useState<Item[]>([])

  const [activeShowStatus, setActiveShowStatus] = useState<typeItem>('all')


  const [inputValue, setInputValue] = useState<string>('')
  const [paginationPage, setPaginationPage]=useState(1)

  const inputChange:InputProps['onChange'] = (e) => {
    setInputValue(e.target.value)
  }

  const showList = useMemo(() => {
    if(activeShowStatus === 'all') {
      return list.map(item => item)
    } else if(activeShowStatus === 'done') {
      return list.filter(item => item.status === 'done')
    } else if(activeShowStatus === 'todo') {
      return list.filter(item => item.status === 'todo')
    } else {
      return []
    }
  }, [list, activeShowStatus])

  const totalVal = useMemo(()=> {
    return showList.length
  }, [showList])


  const onCheckBoxChange = ( e:CheckboxChangeEvent,index: number,) => {
    const newList = [...list];
    
    const newObj:Item = {...newList[index], status: e.target.checked ? 'done' : 'todo'};
    if(e.target.checked) {
      newList.splice(index, 1)
      newList.push(newObj)
    } else {
      const firstDoneIndex = newList.findIndex(item => item.status === 'done');
      newList.splice(index, 1)
      newList.splice(firstDoneIndex,0, newObj)
    }

    setList(newList)
  };

  const handleKeyUp:InputProps['onKeyDown'] = (event) => {
    if(event.code === 'Enter') {
      addTxt((event.target as HTMLInputElement).value)
    }
  }

  function addTxt(value: string) {
    if(value === '') return message.warning('请输入待办事项')
      const newStatus:Item = {
        text: value,
        status: 'todo',
        date: new Date().getTime()
      }
      const newList = [newStatus,...list ]
      setList(newList);
      dispatch(todoAdded(newList))
      setInputValue('')
  }

  const addDoneText = () => {
      addTxt(inputValue)
  }

  function handleTxtStatus(params:string): 'green' | undefined {
    return activeShowStatus === params ? 'green' : undefined
  }

  function changeShowTxt(type:typeItem) {
    setActiveShowStatus(type)
  }

  useEffect(() => {
    changeShowTxt(activeShowStatus)
  }, [list, activeShowStatus])

  const handlePaginationChange:PaginationProps['onChange'] = (e) => {
    
    setPaginationPage(e)
  } 




  return (
    <>
      <div className='todo-box'>
        <div className='input-container'>
          <Input placeholder="请输入待办" value={inputValue} onKeyUp={handleKeyUp} onChange={inputChange} className='txt-input'/>
           <Button type="primary" size="small" onClick={addDoneText}>
            提交
          </Button>
        </div>
        <div className='button-txt'>
          <Button color={handleTxtStatus('all')} variant="solid" size="small" onClick={()=>changeShowTxt('all')}>
            全部
          </Button>
          <Button color={handleTxtStatus('todo')} variant="solid" size="small" onClick={()=>changeShowTxt('todo')}>
            待办
          </Button>
          <Button color={handleTxtStatus('done')} variant="solid" size="small" onClick={()=>changeShowTxt('done')}>
            已办
          </Button>
        </div>
        <div className='list-c'>
          {
            showList.length > 0 ? showList.map((item, index)=> {
              return (
                <div key={index} className={`list-container ${item.status === 'done' ? 'done': ''}`} >
                  <span className='list-text'>{item.text}</span> 
                  <Checkbox checked={item.status === 'done'} onChange={(e) => onCheckBoxChange(e, index)}></Checkbox>
                </div>
              )
            })
            : <div className='no-data'>暂未数据</div>
          }
        </div>
        <div className='Pagination'>

        </div>
        <div>
        111

        {toDoList1}
        </div>
        <Pagination className='pagination-container' current={paginationPage} total={totalVal} hideOnSinglePage={true} pageSize={10} align="end" onChange={handlePaginationChange}/>
      </div>
    </>
  )
}