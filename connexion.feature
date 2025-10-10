# language: fr
Fonctionnalité: Connexion de l'utilisateur
  En tant qu'utilisateur enregistré
  Je veux me connecter à mon compte en utilisant mon email et mon mot de passe
  Afin d'accéder à mon tableau de bord personnel

  Scénario: Connexion réussie avec des identifiants valides
    Étant donné que je suis sur la page de connexion
    Et que je suis un utilisateur enregistré avec l'email "user@example.com" et le mot de passe "Password123"
    Quand je saisis "user@example.com" dans le champ email
    Et je saisis "Password123" dans le champ mot de passe
    Et je clique sur le bouton "Se connecter"
    Alors je suis redirigé vers "/dashboard"

  Scénario: Échec de connexion avec un mot de passe incorrect
    Étant donné que je suis sur la page de connexion
    Et qu'un utilisateur existe avec l'email "user@example.com"
    Quand je saisis "user@example.com" dans le champ email
    Et je saisis "MauvaisMotDePasse" dans le champ mot de passe
    Et je clique sur le bouton "Se connecter"
    Alors je reste sur la page de connexion
    Et je vois le message d'erreur "Email ou mot de passe incorrect."

  Scénario: Échec de connexion avec un email inexistant
    Étant donné que je suis sur la page de connexion
    Quand je saisis "inconnu@example.com" dans le champ email
    Et je saisis "MotDePasse123" dans le champ mot de passe
    Et je clique sur le bouton "Se connecter"
    Alors je reste sur la page de connexion
    Et je vois le message d'erreur "Email ou mot de passe incorrect."