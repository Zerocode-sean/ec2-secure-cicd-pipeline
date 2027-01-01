const { exec } = require("child_process");
const { warn, time } = require("console");
const { cwd, env } = require("process");

module.exports = {
  apps : [
    {
      name: "ec2-secure-cicd-app",
      script: "./app/app.js",
      cwd: __dirname,

      instance: 1,
      exec_mode: "fork",

      autorestart: true,
      watch: false,
      max_memory_restart: "200M",

      restart_delay: 3000,
      max_restarts: 10,

      env: { 
        NODE_ENV: "production",
        PORT: 3000
    },

    time: true,
  }
]

};