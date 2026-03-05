import { useState } from 'react'

interface FormData {
  name: string
  age: number
}

function UserForm() {
  // 初始化状态
  const [formData, setFormData] = useState<FormData>({
    name: '',
    age: 0
  })

  // 用泛型定义 handleChange，约束 key 和 value 的类型匹配，value 类型 = FormData 中 key 对应的类型
  const handleChange = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value
    }))
  }

  return (
    <div style={{ padding: 20 }}>
      <div style={{ marginBottom: 10 }}>
        <label>姓名：</label>
        <input
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="请输入姓名"
        />
      </div>

      <div style={{ marginBottom: 10 }}>
        <label>年龄：</label>
        <input
          value={formData.age}
          onChange={(e) => handleChange('age', Number(e.target.value))}
          placeholder="请输入年龄"
          type="number"
        />
      </div>

      {/* 展示当前表单数据，便于验证 */}
      <div>
        <pre>当前数据：{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  )
}

export default UserForm
