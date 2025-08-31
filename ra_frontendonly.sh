## check deploy.sh for frontend and backend deployment

echo "Getting IP address..."
IP=$(hostname -I)
#Capture only the IPv4 address
IFS=' '
read -a straa <<< "$IP"
IP=${straa[0]}

echo "Deploying CEMS Admin on $IP"
cd ~/cems-admin

echo "Switching to branch main"
git checkout main

echo "Pulling latest changes"
git pull

echo "install npm dependencies"
npm install --prefix frontend-new

echo "Building app..."
npm run build --prefix frontend-new

echo "Deploying files to /var/www/html..."
cp -r frontend-new/dist/* /var/www/html

echo "Done!"
