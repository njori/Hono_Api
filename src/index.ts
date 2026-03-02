import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/json', (c)=>{
  return c.json({
    message:"Welcome back",
    status:"Running smoothly",
    statuscode:"400"})

} )

serve({
  fetch: app.fetch,
  port: 6030
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
