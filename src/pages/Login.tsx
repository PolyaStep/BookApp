import { useState } from "react";
import { IonPage, IonHeader, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonButton } from "@ionic/react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const onSubmit = async (): Promise<void> => {
    try {
      await login(email, password);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      setErr(msg);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonTitle>Login</IonTitle>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">Email</IonLabel>
          <IonInput
            value={email}
            onIonInput={(e: CustomEvent) =>
              setEmail((e.target as HTMLInputElement).value)
            }
          />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Password</IonLabel>
          <IonInput
            type="password"
            value={password}
            onIonInput={(e: CustomEvent) =>
              setPassword((e.target as HTMLInputElement).value)
            }
          />
        </IonItem>

        {err && <p style={{ color: "crimson" }}>{err}</p>}

        <IonButton expand="block" onClick={onSubmit}>
          Sign in
        </IonButton>
        <p style={{ marginTop: 16 }}>
          No account? <Link to="/register">Register</Link>
        </p>
      </IonContent>
    </IonPage>
  );
}
