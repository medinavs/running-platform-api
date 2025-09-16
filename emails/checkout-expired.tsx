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
  Img,
} from "@react-email/components";
import { EmailFooter } from "./footer";

export const CheckoutExpiredEmail = ({
  userName,
  eventName,
  eventId,
  paymentMethod,
  eventImageUrl,
  websiteUrl = "https://panrunnersports.com.br"
}) => (
  <Html>
    <Head />
    <Preview>
      {paymentMethod === 'boleto' 
        ? `Seu boleto para ${eventName} expirou` 
        : `Seu pagamento para ${eventName} expirou`}
    </Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={warningSection}>
          <Heading as="h2" style={h2Style}>
            {paymentMethod === 'boleto' 
              ? 'Seu boleto expirou' 
              : 'Seu pagamento expirou'}
          </Heading>
        </Section>
        
        <Text style={paragraph}>
          Olá {userName},
        </Text>
        
        <Text style={paragraph}>
          {paymentMethod === 'boleto' 
            ? `Infelizmente, o boleto para sua inscrição no evento ${eventName} expirou sem que identificássemos o pagamento.` 
            : `Infelizmente, sua sessão de pagamento para o evento ${eventName} expirou sem que a transação fosse concluída.`}
        </Text>
        
        {eventImageUrl && (
          <Section style={{margin: '20px 0', textAlign: 'center'}}>
            <Img
              src={eventImageUrl}
              alt={`Imagem do evento ${eventName}`}
              width="200"
              height="auto"
              style={{borderRadius: '8px', maxHeight: '150px', objectFit: 'cover'}}
            />
          </Section>
        )}
        
        <Section style={expiredSection}>
          <Heading as="h3" style={h3Style}>
            O que aconteceu?
          </Heading>
          
          <Text style={explanationText}>
            {paymentMethod === 'boleto' 
              ? 'O prazo para pagamento do seu boleto expirou e não identificamos o pagamento em nosso sistema.' 
              : 'O tempo limite para completar o pagamento expirou antes que a transação fosse finalizada.'}
          </Text>
        </Section>
        
        <Section style={{margin: '30px 0'}}>
          <Heading as="h3" style={h3Style}>
            O que fazer agora?
          </Heading>
          
          <Text style={paragraph}>
            Você ainda pode participar do evento! Basta iniciar uma nova inscrição:
          </Text>
          
          <Section style={{textAlign: 'center', margin: '25px 0'}}>
            <Link href={`${websiteUrl}/events/${eventId}`} style={buttonStyle}>
              FAZER NOVA INSCRIÇÃO
            </Link>
          </Section>
          
          <Text style={noteText}>
            <strong>Importante:</strong> A disponibilidade de vagas pode ter sido alterada desde sua tentativa anterior.
          </Text>
        </Section>
        
        <Text style={paragraph}>
          {paymentMethod === 'boleto'
            ? 'Se você já realizou o pagamento do boleto e acredita que houve algum erro, por favor entre em contato com nosso suporte imediatamente com o comprovante de pagamento.'
            : 'Se você encontrou problemas ao realizar o pagamento e precisa de ajuda, nossa equipe de suporte está à disposição para auxiliá-lo.'}
        </Text>
        
        <Section style={{textAlign: 'center', margin: '30px 0 20px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '8px'}}>
          <Text style={{...paragraph, margin: '0 0 10px'}}>
            <strong>Precisa de ajuda?</strong>
          </Text>
          <Link href="mailto:suporte@panrunnersports.com.br" style={link}>
            suporte@panrunnersports.com.br
          </Link>
        </Section>
        
        <Text style={paragraph}>
          Esperamos vê-lo em breve!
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

const warningSection = {
  textAlign: 'center',
  margin: '0 0 30px',
};

const h2Style = {
  color: '#e74c3c',
  fontSize: '28px',
  margin: '0',
  padding: '0',
};

const h3Style = {
  fontSize: '20px',
  color: '#444',
  margin: '0 0 15px',
};

const paragraph = {
  fontSize: '16px',
  lineHeight: '1.5',
  color: '#3a3a3a',
  margin: '16px 0',
};

const expiredSection = {
  margin: '25px 0',
  padding: '20px',
  border: '1px solid #f0f0f0',
  borderRadius: '8px',
  backgroundColor: '#fafafa',
};

const explanationText = {
  fontSize: '16px',
  lineHeight: '1.5',
  color: '#555',
  margin: '10px 0',
};

const noteText = {
  fontSize: '14px',
  fontStyle: 'italic',
  color: '#666',
  margin: '15px 0 0',
  textAlign: 'center',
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

const link = {
  color: '#FF5722',
  textDecoration: 'underline',
};

const hr = {
  borderColor: '#eaeaea',
  margin: '26px 0',
};

export default CheckoutExpiredEmail;