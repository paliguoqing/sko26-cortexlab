// Jenkins pipeline for the Cortex lab (used by the regional SE Jenkins).
pipeline {
    agent { label 'linux-docker' }

    options {
        timestamps()
        timeout(time: 60, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '20'))
        disableConcurrentBuilds()
    }

    parameters {
        choice(name: 'DEPLOY_PART', choices: ['none', 'part1', 'part2'], description: 'Deploy after validation')
    }

    environment {
        AWS_REGION = 'ap-southeast-2'
    }

    stages {
        stage('Lint') {
            parallel {
                stage('cfn-lint') {
                    agent { docker { image 'python:3.12-slim'; reuseNode true } }
                    steps {
                        sh 'pip install --quiet cfn-lint pyyaml'
                        sh 'cfn-lint --config-file tests/cfn-lint.yaml'
                    }
                }
                stage('shellcheck') {
                    agent { docker { image 'koalaman/shellcheck-alpine:stable'; reuseNode true } }
                    steps {
                        sh 'shellcheck --severity=warning scripts/*.sh'
                    }
                }
            }
        }

        stage('Runbook app') {
            agent { docker { image 'node:22-alpine'; reuseNode true } }
            steps {
                dir('app') {
                    sh 'npm ci'
                }
            }
        }

        stage('Deploy') {
            when {
                allOf {
                    branch 'main'
                    not { expression { params.DEPLOY_PART == 'none' } }
                }
            }
            steps {
                input message: "Deploy ${params.DEPLOY_PART} to the lab account?", ok: 'Deploy'
                withCredentials([[$class: 'AmazonWebServicesCredentialsBinding', credentialsId: 'cortexlab-aws']]) {
                    sh "scripts/deploy-${params.DEPLOY_PART}.sh"
                }
            }
        }
    }

    post {
        always {
            cleanWs()
        }
    }
}
