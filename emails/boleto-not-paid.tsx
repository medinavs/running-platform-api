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
  Preview,
  Img
} from "@react-email/components";
import { EmailFooter } from "./footer.tsx";

export const BoletoNotPaidEmail = ({
  userName,
  eventName,
  eventId,
  failureReason,
  supportEmail = "suporte@panrunnersports.com.br",
  websiteUrl = "https://panrunnersports.com.br"
}) => (
  <Html>
    <Head />
    <Preview>Informações sobre seu boleto para o evento {eventName}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={headerSection}>
          <Heading as="h2" style={h2Style}>
            Pagamento não identificado
          </Heading>
        </Section>
        
        <Text style={paragraph}>
          Olá {userName},
        </Text>
        
        <Text style={paragraph}>
          Infelizmente, não identificamos o pagamento do seu boleto para o evento <strong>{eventName}</strong>. 
        </Text>
        
        <Section style={failureSection}>
          <Heading as="h3" style={h3Style}>
            O que aconteceu?
          </Heading>
          
          <Text style={explanationText}>
            {failureReason || 
              "Não conseguimos identificar o pagamento do seu boleto dentro do prazo. Isso pode acontecer por diferentes motivos, como problemas no processamento bancário ou o pagamento não ter sido realizado."}
          </Text>
        </Section>
        
        <Text style={paragraph}>
          Sua pré-inscrição foi cancelada automaticamente devido à falta de confirmação do pagamento.
        </Text>
        
        <Section style={{margin: '25px 0', textAlign: 'center'}}>
          <Img 
            src="https://i.imgur.com/Fj8OFjq.png"
            width="80" 
            height="80" 
            alt="Ícone de alerta"
            style={{margin: '0 auto'}}
          />
        </Section>
        
        <Section style={optionsSection}>
          <Heading as="h3" style={h3Style}>
            O que você pode fazer agora:
          </Heading>
          
          <ul style={listStyle}>
            <li style={listItemStyle}>
              <strong>Se você já pagou o boleto:</strong> Entre em contato imediatamente com nossa equipe 
              de suporte enviando o comprovante de pagamento para {" "}
              <Link href={`mailto:${supportEmail}`} style={link}>{supportEmail}</Link>
            </li>
            <li style={listItemStyle}>
              <strong>Se você não pagou o boleto:</strong> Você pode iniciar uma nova inscrição 
              no evento, caso ainda haja vagas disponíveis.
            </li>
          </ul>
          
          <Section style={{textAlign: 'center', margin: '25px 0 15px'}}>
            <Link
              href={`${websiteUrl}/events/${eventId}`}
              style={buttonStyle}
              target="_blank"
              rel="noopener noreferrer"
            >
              FAZER NOVA INSCRIÇÃO
            </Link>
          </Section>
        </Section>
        
        <Section style={contactSection}>
          <Text style={{...paragraph, textAlign: 'center', margin: '0 0 10px'}}>
            <strong>Precisa de ajuda?</strong>
          </Text>
          <Text style={{...paragraph, textAlign: 'center', margin: '0'}}>
            Nossa equipe está à disposição para ajudar através do email{" "}
            <Link href={`mailto:${supportEmail}`} style={link}>{supportEmail}</Link>
          </Text>
        </Section>
        
        <Text style={paragraph}>
          Esperamos vê-lo em um dos nossos próximos eventos!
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

const headerSection = {
  textAlign: 'center',
  margin: '0 0 30px',
};

const h2Style = {
  color: '#d32f2f',
  fontSize: '28px',
  margin: '0',
  padding: '0',
};

const paragraph = {
  fontSize: '16px',
  lineHeight: '1.5',
  color: '#3a3a3a',
  margin: '16px 0',
};

const failureSection = {
  margin: '20px 0',
  padding: '15px',
  backgroundColor: '#feebef',
  borderRadius: '6px',
  borderLeft: '4px solid #d32f2f',
};

const h3Style = {
  fontSize: '18px',
  color: '#333',
  margin: '0 0 15px',
};

const explanationText = {
  fontSize: '16px',
  lineHeight: '1.5',
  color: '#555',
  margin: '10px 0',
};

const optionsSection = {
  margin: '25px 0',
  padding: '20px',
  backgroundColor: '#f9f9f9',
  borderRadius: '6px',
  border: '1px solid #eaeaea',
};

const listStyle = {
  paddingLeft: '20px',
  margin: '15px 0',
};

const listItemStyle = {
  margin: '12px 0',
  fontSize: '16px',
  lineHeight: '1.5',
  color: '#3a3a3a',
};

const buttonStyle = {
  display: 'inline-block',
  backgroundColor: '#FF5722',
  color: '#ffffff',
  fontWeight: 'bold',
  padding: '12px 30px',
  borderRadius: '4px',
  textDecoration: 'none',
  textAlign: 'center',
  fontSize: '16px',
};

const contactSection = {
  margin: '30px 0 20px',
  padding: '20px',
  backgroundColor: '#f5f5f5',
  borderRadius: '8px',
  textAlign: 'center',
};

const link = {
  color: '#FF5722',
  textDecoration: 'underline',
};

const hr = {
  borderColor: '#eaeaea',
  margin: '26px 0',
};

export default BoletoNotPaidEmail;