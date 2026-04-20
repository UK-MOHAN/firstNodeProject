pipeline {
    agent any

    tools {
        nodejs 'Node18'
    }

    environment {
        PATH        = "/opt/homebrew/bin:${env.PATH}"
        APP_NAME    = "typescript-practice"
        PORT        = "3000"
        JIRA_URL    = "https://deltadesigns.atlassian.net"
        PROJECT_KEY = "KAN"
    }

    stages {

        stage('Get Commit Info') {
            steps {
                script {
                    env.GIT_COMMIT_MSG = sh(
                        script: 'git log -1 --pretty=%B',
                        returnStdout: true
                    ).trim()

                    env.GIT_AUTHOR = sh(
                        script: 'git log -1 --pretty=%an',
                        returnStdout: true
                    ).trim()

                    env.GIT_COMMIT_HASH = sh(
                        script: 'git log -1 --pretty=%h',
                        returnStdout: true
                    ).trim()

                    env.GIT_BRANCH_NAME = sh(
                        script: 'git rev-parse --abbrev-ref HEAD',
                        returnStdout: true
                    ).trim()

                    def matcher = (env.GIT_COMMIT_MSG =~ /([A-Z]+-\d+)/)
                    env.JIRA_TICKET = matcher.find() ? matcher[0][1] : 'NO-TICKET'

                    echo "====================================="
                    echo "Ticket  : ${env.JIRA_TICKET}"
                    echo "Author  : ${env.GIT_AUTHOR}"
                    echo "Message : ${env.GIT_COMMIT_MSG}"
                    echo "Hash    : ${env.GIT_COMMIT_HASH}"
                    echo "Branch  : ${env.GIT_BRANCH_NAME}"
                    echo "Build   : #${env.BUILD_NUMBER}"
                    echo "====================================="
                }
            }
        }

        stage('Check Node') {
            steps {
                echo 'Checking Node...'
                sh 'node --version'
                sh 'npm --version'
                sh 'which node'
            }
        }

        stage('NPM Install') {
            steps {
                echo 'Installing dependencies...'
                sh 'npm install'
                sh 'ls node_modules | head -10'
            }
        }

        stage('Lint') {
            steps {
                echo 'Running lint...'
                sh 'npm run lint'
            }
        }

        stage('Test') {
            steps {
                echo 'Running tests...'
                sh 'npm test'
            }
        }

        stage('TypeScript Build') {
            steps {
                echo 'Compiling TypeScript...'
                sh 'npm run build'
                sh 'ls -lh dist/'
                echo 'TypeScript compiled to JavaScript!'
            }
        }

        stage('Check Build') {
            steps {
                echo 'Checking build output...'
                sh 'ls -la dist/'
                sh 'cat dist/index.js | head -20'
            }
        }

        stage('Notify Jira') {
            when {
                expression { return env.JIRA_TICKET != 'NO-TICKET' }
            }
            steps {
                script {
                    withCredentials([usernamePassword(
                        credentialsId: 'jira-creds',
                        usernameVariable: 'JIRA_USER',
                        passwordVariable: 'JIRA_TOKEN'
                    )]) {
                        sh """
                            curl -s -X POST \\
                            -H "Content-Type: application/json" \\
                            -u "${JIRA_USER}:${JIRA_TOKEN}" \\
                            -d '{"body": "Build #${BUILD_NUMBER} PASSED - Author: ${GIT_AUTHOR} - Ticket: ${JIRA_TICKET}"}' \\
                            "${JIRA_URL}/rest/api/2/issue/${JIRA_TICKET}/comment"
                        """
                    }
                }
            }
        }

        stage('Deploy') {
            when {
                branch 'main'
            }
            steps {
                echo 'Deploying TypeScript app...'
                sh '''
                    pkill -f "node dist/index.js" || true
                    sleep 2
                    nohup node dist/index.js > app.log 2>&1 &
                    echo "App running on port 3000!"
                '''
            }
        }
    }

    post {
        success {
            echo "BUILD SUCCESS - Ticket: ${env.JIRA_TICKET} - Build: #${env.BUILD_NUMBER}"
        }
        failure {
            echo "BUILD FAILED - Ticket: ${env.JIRA_TICKET}"
        }
        always {
            echo "Build #${env.BUILD_NUMBER} finished!"
        }
    }
}