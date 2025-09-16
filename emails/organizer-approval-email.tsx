// @ts-nocheck
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Hr,
  Link,
  Heading,
  Preview
} from "@react-email/components";
import { EmailFooter } from "./footer";

export const OrganizerApprovalEmail = ({
  userName,
  userEmail,
  temporaryPassword,
  stripeAccountUrl
}) => (
  <Html>
    <Head />
    <Preview>Parabéns! Seu pedido de organizador foi aprovado na PanRunner!</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading as="h2" style={h2Style}>
          Parabéns! Seu pedido de organizador foi aprovado!
        </Heading>
        
        <Text style={paragraph}>
          Olá {userName},
        </Text>
        
        <Text style={paragraph}>
          Estamos felizes em informar que seu pedido para se tornar organizador na PanRunner foi aprovado.
        </Text>
        
        <Section style={credentialsBox}>
          <Heading as="h3" style={h3Style}>
            Suas credenciais de acesso:
          </Heading>
          
          <Text style={credentialsText}>
            <strong>Email:</strong> {userEmail}
          </Text>
          
          <Text style={credentialsText}>
            <strong>Senha temporária:</strong> {temporaryPassword}
          </Text>
        </Section>
        
        <Text style={{...paragraph, fontWeight: 'bold'}}>
          Importante: Por motivos de segurança, recomendamos que você altere sua senha após o primeiro login.
        </Text>
        
        <Text style={paragraph}>
          <strong>Para completar o cadastro, visite:</strong> <Link href={stripeAccountUrl} style={link}>{stripeAccountUrl}</Link>
        </Text>
        
        <Text style={paragraph}>
          Se tiver qualquer dúvida, não hesite em entrar em contato com nossa equipe de suporte.
        </Text>
        
        <Text style={paragraph}>
          Atenciosamente,<br />
          Equipe PanRunner
        </Text>
        
        <Hr style={hr} />
        
        <EmailFooter />
      </Container>
    </Body>
  </Html>
);

const main = {
  fontFamily: 'Arial, sans-serif',
  backgroundColor: '#ffffff',
};

const container = {
  maxWidth: '600px',
  margin: '0 auto',
  padding: '20px',
};

const h2Style = {
  color: '#333',
  fontSize: '24px',
  marginBottom: '20px',
};

const h3Style = {
  marginTop: 0,
  fontSize: '18px',
  color: '#444',
};

const paragraph = {
  fontSize: '16px',
  lineHeight: '1.5',
  color: '#3a3a3a',
  margin: '16px 0',
};

const credentialsBox = {
  margin: '20px 0',
  padding: '15px',
  border: '1px solid #ddd',
  borderRadius: '5px',
  backgroundColor: '#f9f9f9',
};

const credentialsText = {
  fontSize: '16px',
  lineHeight: '1.5',
  margin: '8px 0',
};

const link = {
  color: '#FF5722',
  textDecoration: 'underline',
};

const hr = {
  borderColor: '#eaeaea',
  margin: '26px 0',
};

export default OrganizerApprovalEmail;