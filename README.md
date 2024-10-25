
# deploy
pnpm run build
cp -R dist/ bob:/shared/jails/pt_jail/shared/astroapps/static-site/
on bob, cd /shared/jails/pt_jail/shared/astroapps/static-site/dist && nohup python3 -m http.server 8051 
