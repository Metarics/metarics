import type { ServiceAccount } from "firebase-admin";
import { initializeApp, cert } from "firebase-admin/app";

const serviceAccount = {
    "type": "service_account",
    "project_id": "thebrosproj",
    "private_key_id": "***REMOVED***",
    "private_key": "***REMOVED***\n",
    "client_email": "firebase-adminsdk-lewzq@thebrosproj.iam.gserviceaccount.com",
    "client_id": "102689665527294055563",
    "auth_uri": "https://accounts.google.com/o/oauth2/auth",
    "token_uri": "https://oauth2.googleapis.com/token",
    "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
    "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-lewzq%40thebrosproj.iam.gserviceaccount.com",
    "universe_domain": "googleapis.com"
  }  

export const app = initializeApp({
  credential: cert(serviceAccount as ServiceAccount),
});