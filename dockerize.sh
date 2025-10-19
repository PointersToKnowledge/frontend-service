#!/bin/bash 

if [ -z "$VERSION" ]; then 
    VERSION='latest'
fi

docker build --no-cache -t lanphgphm/web-app:"$VERSION" .

docker push lanphgphm/web-app:"$VERSION"