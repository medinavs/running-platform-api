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
import { EmailFooter } from "./footer";

export const EventApprovalEmail = ({
  organizerName,
  eventName,
  eventDate,
  eventLocation,
  eventBannerUrl,
  eventDetailsUrl
}) => (
  <Html>
    <Head />
    <Preview>Seu evento {eventName} foi aprovado na PanRunner!</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading as="h2" style={h2Style}>
          Parabéns! Seu evento foi aprovado!
        </Heading>
        
        <Text style={paragraph}>
          Olá {organizerName},
        </Text>
        
        <Text style={paragraph}>
          Temos o prazer de informar que seu evento <strong>{eventName}</strong> foi aprovado e já está publicado na plataforma PanRunner!
        </Text>

        {eventBannerUrl && (
          <Section style={{margin: '20px 0'}}>
            <Img
              src={eventBannerUrl}
              alt={`Banner do evento ${eventName}`}
              width="100%"
              height="auto"
              style={{borderRadius: '8px', maxHeight: '200px', objectFit: 'cover'}}
            />
          </Section>
        )}
        
        <Section style={eventDetailsBox}>
          <Heading as="h3" style={h3Style}>
            Detalhes do evento:
          </Heading>
          
          <Text style={detailsText}>
            <strong>Nome:</strong> {eventName}
          </Text>
          
          <Text style={detailsText}>
            <strong>Data:</strong> {eventDate}
          </Text>
          
          <Text style={detailsText}>
            <strong>Local:</strong> {eventLocation}
          </Text>
        </Section>
        
        <Text style={paragraph}>
          Seu evento agora está disponível para visualização e inscrições dos participantes. Você pode acompanhar as inscrições e gerenciar os detalhes do evento através do seu painel de organizador.
        </Text>
        
        <Section style={{textAlign: 'center', margin: '30px 0'}}>
          <Link
            href={eventDetailsUrl}
            style={buttonStyle}
          >
            ACESSAR MEU EVENTO
          </Link>
        </Section>
        
        <Text style={{...paragraph, fontWeight: 'bold'}}>
          Dicas para promover seu evento:
        </Text>
        
        <ul style={listStyle}>
          <li style={listItemStyle}>Compartilhe o link do evento nas suas redes sociais</li>
          <li style={listItemStyle}>Envie convites personalizados para sua lista de contatos</li>
          <li style={listItemStyle}>Crie um evento no Facebook e vincule ao seu evento na PanRunner</li>
          <li style={listItemStyle}>Considere parcerias com empresas locais para maior visibilidade</li>
        </ul>
        
        <Text style={paragraph}>
          Se precisar de qualquer suporte ou tiver dúvidas sobre como gerenciar seu evento, nossa equipe está à disposição através do email <Link href="mailto:suporte@panrunnersports.com.br" style={link}>suporte@panrunnersports.com.br</Link>.
        </Text>
        
        <Text style={paragraph}>
          Desejamos muito sucesso para o seu evento!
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

const eventDetailsBox = {
  margin: '20px 0',
  padding: '15px',
  border: '1px solid #ddd',
  borderRadius: '5px',
  backgroundColor: '#f9f9f9',
};

const detailsText = {
  fontSize: '16px',
  lineHeight: '1.5',
  margin: '8px 0',
};

const buttonStyle = {
  display: 'inline-block',
  backgroundColor: '#FF5722',
  color: '#ffffff',
  fontWeight: 'bold',
  padding: '12px 24px',
  borderRadius: '4px',
  textDecoration: 'none',
  textAlign: 'center',
};

const listStyle = {
  paddingLeft: '20px',
  margin: '16px 0',
};

const listItemStyle = {
  margin: '8px 0',
  fontSize: '16px',
  lineHeight: '1.5',
  color: '#3a3a3a',
};

const link = {
  color: '#FF5722',
  textDecoration: 'underline',
};

const hr = {
  borderColor: '#eaeaea',
  margin: '26px 0',
};

export default EventApprovalEmail;