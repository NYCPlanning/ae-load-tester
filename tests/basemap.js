import http from 'k6/http';
import { sleep } from 'k6';

const hostOs = __ENV.HOST_OS;
if (hostOs !== "LINUX" && hostOs !== "MAC") throw new Error("Invalid host os", hostOs);

const sourceFileName = hostOs === "LINUX" ? "basemap-linux-host" : "basemap-mac-host";
const REQUESTS = JSON.parse(open(`requests/${sourceFileName}.json`));
export const options = {
  batch: 200,
  batchPerHost: 10,
  discardResponseBodies: true,
  stages: [
    {
      target: 20,
      duration: "6m"
    },
    {
      target: 20,
      duration: "1m"
    },
    {
      target: 0,
      duration: "3m"
    }
  ]
};

export default function () {
  http.batch(REQUESTS);

  // unit is seconds
  sleep(0.1);
}
