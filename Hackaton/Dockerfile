FROM gcc:13 AS build
# CHANGED: Boost instead of asio
RUN apt-get update && apt-get install -y cmake libboost-system-dev libboost-filesystem-dev
WORKDIR /app
COPY . .
RUN cmake -B build && cmake --build build

FROM debian:bookworm-slim
# CHANGED: Boost runtime libs
RUN apt-get update && apt-get install -y libboost-system1.74.0 libboost-filesystem1.74.0
WORKDIR /app
# must match the add_executable name
COPY --from=build /app/build/server .
COPY static ./static
EXPOSE 8080
CMD ["./server"]