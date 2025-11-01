pipeline {
    agent any

    stages {
        stage('Build Docker Image') {
            steps {
                echo 'Building Docker image...'
                sh 'docker build -t hello-devops:latest .'
            }
        }

        stage('Run Docker Container') {
            steps {
                echo 'Running container...'
                sh '''
                    docker stop devops-app || true
                    docker rm devops-app || true
                    docker run -d -p 3000:3000 --name devops-app hello-devops:latest
                '''
            }
        }
    }

    post {
        success {
            echo '✅ Build & Deployment Successful!'
        }
        failure {
            echo '❌ Build Failed!'
        }
    }
}
