import React, { useState } from 'react'

// 1. 自定义类型（约束 props）
interface UserCardProps {
  name: string // 字符串类型
  age: number // 数字类型
  isVip?: boolean // 可选布尔类型
  tags: string[] // 字符串数组
  extra: object // 任意对象
  onCardClick: () => void // 无返回值函数
}

// 2. 组件中使用各种类型
const UserCard: React.FC<UserCardProps> = ({
  name,
  age,
  isVip = false,
  tags,
  extra,
  onCardClick
}) => {
  // 3. 状态使用基础类型/引用类型
  const [count, setCount] = useState<number>(0) // 数字状态
  const [userInfo, setUserInfo] = useState<{ phone: string }>({ phone: '13800138000' }) // 对象状态

  return (
    <div onClick={onCardClick}>
      <h2>{name}</h2>
      <p>年龄:{age}</p>
      <p>VIP:{isVip ? '是' : '否'}</p>
      <p>标签:{tags.join(',')}</p>
      <p>额外信息:{JSON.stringify(extra)}</p>
      <p>点击次数:{count}</p>
      {/* userInfo 变量，渲染手机号 */}
      <p>手机号:{userInfo.phone}</p>
      <button onClick={() => setCount(count + 1)}>点击+1</button>
      {/* 添加修改 userInfo 的按钮，使用 setUserInfo */}
      <button onClick={() => setUserInfo({ phone: '110' })}>修改手机号</button>
    </div>
  )
}

function TestUserCard() {
  return (
    <UserCard
      name="张三" // string
      age={25} // number
      tags={['前端', 'React']} // string[]
      extra={{ address: '北京' }} // object
      onCardClick={() => console.log('点击卡片')} // function
    />
  )
}

export default TestUserCard
