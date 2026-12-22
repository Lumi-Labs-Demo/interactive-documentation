import { Worker } from '@notionhq/workers'
const worker = new Worker()
export default worker
worker.customBlock('workerGuide', {
  path: './blocks/hello-world', command: 'npx vite build', output: 'dist',
  name: 'Build your first Worker', description: 'An interactive guide to creating and deploying a Notion Worker.',
  icon: { type: 'emoji', emoji: '🛠️' }, slashCommand: 'worker-guide', version: 1, dataSources: {},
  grants: [{ action: 'network.fetch', resource: 'https://developers.notion.com' }],
})
