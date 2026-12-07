# T-300-Backend

A Kafka-based restaurant order demo. The producer publishes order events to
`restaurant.orders.created`; the kitchen, inventory, and notification services
consume those events independently.

## Prerequisites

- Node.js and npm
- Docker Desktop (or another Docker Engine) running

## 1. Install dependencies

From this directory, run:

```sh
npm install
```

## 2. Start Kafka

Start the Kafka broker in the background:

```sh
docker compose up -d
```

Wait until Kafka is ready, then create the topic (safe to repeat):

```sh
docker exec -it kafka /opt/kafka/bin/kafka-topics.sh --create --topic restaurant.orders.created --partitions 2 --bootstrap-server localhost:9092
```

Optionally confirm the topic and its partitions:

```sh
docker exec -it kafka /opt/kafka/bin/kafka-topics.sh --describe --bootstrap-server localhost:9092 --topic restaurant.orders.created
```

Command for resetting the group

```sh
docker exec -it kafka /opt/kafka/bin/kafka-consumer-groups.sh --bootstrap-server localhost:9092 --group notification-service-group --topic restaurant.orders.created --reset-offsets --to-earliest --execute
```

## 3. Start the consumers

Open a separate terminal for each service, from this project directory:

```sh
npm run start_consumers
```

#### OR

```sh
node kitchenService.js
```

```sh
node inventoryService.js
```

```sh
node notificationService.js
```

Each service uses its own consumer group and prints events it receives. Leave
these terminals running while sending orders.

## 4. Produce orders

In another terminal, pass a restaurant, customer, and comma-separated items:

```sh
node producer.js --restaurant RESTAURANT-101 --customer "Amit" --items "Paneer Tikka,Butter Naan"
node producer.js --restaurant RESTAURANT-102 --customer "Neha" --items "Chicken Biryani,Salad"
node producer.js --restaurant RESTAURANT-101 --customer "Vikram" --items "Chole Bhature,Lassi"
node producer.js --restaurant RESTAURANT-102 --customer "Ananya" --items "Masala Dosa,Coconut Chutney"
node producer.js --restaurant RESTAURANT-101 --customer "Karan" --items "Veg Pulao,Raita"
node producer.js --restaurant RESTAURANT-102 --customer "Sneha" --items "Palak Paneer,Jeera Rice"
node producer.js --restaurant RESTAURANT-101 --customer "Arjun" --items "Samosa,Masala Chai"
node producer.js --restaurant RESTAURANT-102 --customer "Meera" --items "Pav Bhaji,Buttermilk"
node producer.js --restaurant RESTAURANT-101 --customer "Rohan" --items "Gobi Manchurian,Hakka Noodles"
node producer.js --restaurant RESTAURANT-102 --customer "Isha" --items "Gulab Jamun,Vanilla Ice Cream"
```

## Stop Kafka

Stop and remove the Kafka container while keeping its named data volume:

```sh
docker compose down
```

To also delete Kafka's persisted data, use `docker compose down -v`.
