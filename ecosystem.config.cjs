module.exports = {
  apps: [
    {
      name: 'gemfi-todo-app',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 4009',
      cwd: __dirname,
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: '4009',
      },
    },
  ],
};
