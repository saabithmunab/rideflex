
pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
        timestamps()
    }

    tools {
        nodejs 'node24'
    }

    environment {
        SCANNER_HOME = tool 'sonar-scanner'

        AWS_REGION = 'ap-south-1'
        AWS_ACCOUNT_ID = '329425486392'

        ECR_REGISTRY = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"

        FRONTEND_IMAGE = "${ECR_REGISTRY}/car-rental-frontend"
        BACKEND_IMAGE = "${ECR_REGISTRY}/car-rental-backend"

        IMAGE_TAG = "ci-${BUILD_NUMBER}"
    }

    stages {

        stage('Checkout') {
            steps {
                deleteDir()
                checkout scm
            }
        }

        stage('Verify Tools') {
            steps {
                sh '''
                    git --version
                    node --version
                    npm --version
                    docker --version
                    docker ps
                    trivy --version
                    aws --version
                '''
            }
        }

        stage('Frontend Dependencies') {
            steps {
                dir('client') {
                    sh 'npm ci'
                }
            }
        }

        stage('Backend Dependencies') {
            steps {
                dir('server') {
                    sh 'npm ci'
                }
            }
        }

        stage('Frontend Build') {
            steps {
                dir('client') {
                    sh 'npm run build'
                }
            }
        }

        stage('SonarQube Analysis') {
            steps {
                withSonarQubeEnv('SonarQube') {
                    sh '''
                        "$SCANNER_HOME/bin/sonar-scanner" \
                        -Dsonar.projectKey=car-rental \
                        -Dsonar.projectName=Car-Rental \
                        -Dsonar.sources=client/src,server \
                        -Dsonar.exclusions=**/node_modules/**,**/dist/**,**/coverage/**,**/.env*
                    '''
                }
            }
        }

        stage('Quality Gate') {
            steps {
                timeout(time: 10, unit: 'MINUTES') {
                    script {
                        def qg = waitForQualityGate abortPipeline: false

                        echo "SonarQube Quality Gate: ${qg.status}"

                        if (qg.status != 'OK') {
                            echo 'WARNING: Quality Gate failed.'
                            echo 'Continuing pipeline in report-only mode.'
                        } else {
                            echo 'Quality Gate passed.'
                        }
                    }
                }
            }
        }

        stage('Trivy Filesystem Scan') {
            steps {
                sh '''
                    mkdir -p reports

                    trivy fs \
                        --scanners vuln,secret \
                        --skip-dirs client/node_modules \
                        --skip-dirs server/node_modules \
                        --skip-dirs client/dist \
                        --skip-dirs terraform/.terraform \
                        --severity UNKNOWN,LOW,MEDIUM,HIGH,CRITICAL \
                        --exit-code 0 \
                        --format table \
                        --output reports/filesystem-scan.txt \
                        .

                    cat reports/filesystem-scan.txt
                '''
            }
        }

        stage('Build Frontend Image') {
            steps {
                sh '''
                    docker build \
                        -t "$FRONTEND_IMAGE:$IMAGE_TAG" \
                        ./client
                '''
            }
        }

        stage('Build Backend Image') {
            steps {
                sh '''
                    docker build \
                        -t "$BACKEND_IMAGE:$IMAGE_TAG" \
                        ./server
                '''
            }
        }

        stage('Trivy Frontend Image Scan') {
            steps {
                sh '''
                    mkdir -p reports

                    trivy image \
                        --scanners vuln \
                        --severity UNKNOWN,LOW,MEDIUM,HIGH,CRITICAL \
                        --exit-code 0 \
                        --format table \
                        --output reports/frontend-scan.txt \
                        "$FRONTEND_IMAGE:$IMAGE_TAG"

                    cat reports/frontend-scan.txt
                '''
            }
        }

        stage('Trivy Backend Image Scan') {
            steps {
                sh '''
                    mkdir -p reports

                    trivy image \
                        --scanners vuln \
                        --severity UNKNOWN,LOW,MEDIUM,HIGH,CRITICAL \
                        --exit-code 0 \
                        --format table \
                        --output reports/backend-scan.txt \
                        "$BACKEND_IMAGE:$IMAGE_TAG"

                    cat reports/backend-scan.txt
                '''
            }
        }

        stage('Push Images to ECR') {
            steps {
                withAWS(
                    credentials: 'aws-creds',
                    region: 'ap-south-1'
                ) {
                    sh '''#!/bin/bash
                        set -euo pipefail
                        set +x

                        export DOCKER_CONFIG="$(mktemp -d)"

                        trap 'docker logout "$ECR_REGISTRY" >/dev/null 2>&1 || true; rm -rf "$DOCKER_CONFIG"' EXIT

                        aws ecr get-login-password \
                            --region "$AWS_REGION" | \
                        docker login \
                            --username AWS \
                            --password-stdin \
                            "$ECR_REGISTRY"

                        docker push "$FRONTEND_IMAGE:$IMAGE_TAG"

                        docker push "$BACKEND_IMAGE:$IMAGE_TAG"
                    '''
                }
            }
        }

        stage('Verify ECR Images') {
            steps {
                withAWS(
                    credentials: 'aws-creds',
                    region: 'ap-south-1'
                ) {
                    sh '''
                        aws ecr describe-images \
                            --repository-name car-rental-frontend \
                            --image-ids imageTag="$IMAGE_TAG"

                        aws ecr describe-images \
                            --repository-name car-rental-backend \
                            --image-ids imageTag="$IMAGE_TAG"
                    '''
                }
            }
        }
    }

    post {

        always {
            archiveArtifacts(
                artifacts: 'reports/*.txt',
                allowEmptyArchive: true
            )

            sh '''
                docker image rm \
                    "$FRONTEND_IMAGE:$IMAGE_TAG" \
                    "$BACKEND_IMAGE:$IMAGE_TAG" || true
            '''
        }

        success {
            echo 'CI Pipeline completed successfully!'
            echo 'Security scanning is in report-only mode.'
            echo 'Review SonarQube and Trivy reports.'

            echo "Frontend: ${FRONTEND_IMAGE}:${IMAGE_TAG}"
            echo "Backend: ${BACKEND_IMAGE}:${IMAGE_TAG}"
        }

        failure {
            echo 'CI Pipeline failed!'
            echo 'Check the console output and security reports.'
        }

        cleanup {
            deleteDir()
        }
    }
}
