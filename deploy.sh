## before deploying you need to set up nginx on the server
## https://www.youtube.com/watch?v=KFwFDZpEzXY
## https://www.youtube.com/watch?v=7aRjGIhwyQM&t=1932s


## FRONTEND with NGINX (to do once only)

## sudo apt install nginx
## sudo mkdir /var/www/html <-- this might exists already, we chose html as it's the default, but another folder could do
## sudo chown -R $USER:www-data /var/www/html
## sudo chmod -R 755 /var/www/html
## sudo nano /etc/nginx/sites-available/default 
## the file below might exists already after installing nginx

## server {
##     listen 80;
##     listen [::]:80;
##     root /var/www/html
##     index index.html;
## }
## sudo unlink /etc/nginx/sites-enabled/default
## sudo ln -s /etc/nginx/sites-available/default /etc/nginx/sites-enabled/
## sudo systemctl restart nginx
## sudo nginx -t

## if you want to add STATIC IMAGES TO NGINX 

# /etc/nginx/sites-enabled/default
# Default server configuration
#
# server {
# 	listen 80 default_server;
# 	listen [::]:80 default_server;

# 	root /var/www/html;

# 	# Add index.php to the list if you are using PHP
# 	index index.html index.htm index.nginx-debian.html;

# 	server_name _;

# 	location / {
# 		# First attempt to serve request as file, then
# 		# as directory, then fall back to displaying a 404.
# 		try_files $uri $uri/ =404;
# 	}

# 	location /equipment_pictures/ {
# 		alias /var/www/html/equipment_pictures/;
#       autoindex on;  # Enable directory listing
# 		try_files $uri $uri/ =404;
# 	}
# }

## /var/www/html/equipment_pictures/index.php
# <!DOCTYPE html>
# <html lang="en">
# <head>
#     <meta charset="UTF-8">
#     <title>Directory Index</title>
# </head>
# <body>
#     <h1>Directory Index</h1>
#     <ul>
#         <?php
#         $files = scandir('.');
#         foreach ($files as $file) {
#             if ($file === '.' || $file === '..') continue;
#             echo '<li><a href="' . htmlspecialchars($file) . '">' . htmlspecialchars($file) . '</a></li>';
#         }
#         ?>
#     </ul>
# </body>
# </html>


## BACKEND (to do once only)

## regarding the backend, we can use pm2 to run the loopback 4 backend that runs on node
## install pm2 with sudo npm i -g pm2
## pm2 ecosystem
## nano ecosystem.config.js   
                      
## module.exports = {
##  apps : [{
##    name: 'cems-reims',
##    script: 'cems-admin/backend/dist/index.js',
##    instances: 1,
##    autorestart: true,
##    watch: false, 
## }]
## };

## pm2 start ecosystem.config.js
## pm2 startup
## pm2 save

## to update the backend, we can just pull the latest changes from the repo and restart pm2
## to deploy the frontend, we can build the react app and copy the build folder to the server
## don't forget to link the correct mongodb in the backend
## don't forget to set the proper .env and vite.config.js
## .env should have something like VITE_APP_API_URL=http://localhost:3000 localhost should be replaced with the IP address
## frontend is the old one, the latest is called frontend-new and is running with vite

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
npm install --prefix backend

echo "Building app..."
npm run build --prefix frontend-new
npm run rebuild --prefix backend

echo "Deploying files to /var/www/html..."
cp -r frontend-new/dist/* /var/www/html

echo "Rebooting pm2..."
pm2 restart ~/ecosystem.config.js

echo "Done!"
