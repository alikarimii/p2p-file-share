build:
	docker build -t p2p-file-share --platform=linux/amd64 .
run:
	docker run -d -p 9000:9000 p2p-file-share