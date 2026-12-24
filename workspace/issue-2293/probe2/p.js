console.log(JSON.stringify(process.env.ATOMATON_GH_CALLS_FILE), JSON.stringify(Bun.spawnSync(["sh","-c","echo [${ATOMATON_GH_CALLS_FILE-unset}]"]).stdout.toString()))
