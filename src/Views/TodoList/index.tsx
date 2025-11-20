import React, { useState, useEffect, useMemo } from 'react';
import { Checkbox, Input, Button,message, Pagination } from 'antd';
import type { CheckboxChangeEvent, CheckboxProps, InputProps } from 'antd';
import './index.scss';


type Item = {
  text: string;
  status: 'todo' | 'done'; // 明确状态的可能值
};

type typeItem = 'all' | Item['status']


export default function Home() {
  const [ list, setList ] = useState<Item[]>([])

  // const [ showList, setShowList ] = useState<Item[]>([])

  const [activeShowStatus, setActiveShowStatus] = useState<typeItem>('all')


  const [inputValue, setInputValue] = useState<string>('')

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
        status: 'todo'
      }
      const newList = [newStatus,...list ]
      setList(newList);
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
                  <span className='list-text'>{item.text}</span> <Checkbox checked={item.status === 'done'} onChange={(e) => onCheckBoxChange(e, index)}></Checkbox>
                </div>
              )
            })
            : <div className='no-data'>暂未数据</div>
          }
        </div>
        <div className='Pagination'>

        </div>
        <Pagination defaultCurrent={1} total={50} />
      </div>
    </>
  )
}