# ---------- BUILD ----------
FROM node:22-alpine AS build

# working dir
WORKDIR /app

# copy to install dependencies
COPY package.json yarn.lock ./

# install dependencies
RUN yarn install --frozen-lockfile

# copy the rest
COPY . .

# build app
RUN yarn build

# ---------- FINAL IMAGE ----------
FROM nginx:alpine

# copy built files from build stage to nginx serve directory
COPY --from=build /app/dist /usr/share/nginx/html

# Copy custom nginx configuration if needed
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

# start nginx server
CMD ["nginx", "-g", "daemon off;"]