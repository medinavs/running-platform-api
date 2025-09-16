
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
} from "@react-email/components";
import { EmailFooter } from "./footer";

export const EventRefuseEmail = ({
  organizerName,
  eventName,
  refuseReason,
  guidelinesUrl,
  supportEmail = "suporte@panrunnersports.com.br"
}) => (
  <Html>
    <Head />
    <Preview>Informações sobre sua solicitação de evento na PanRunner</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading as="h2" style={h2Style}>
          Atualização sobre seu evento
        </Heading>
        
        <Text style={paragraph}>
          Olá {organizerName},
        </Text>
        
        <Text style={paragraph}>
          Agradecemos pelo seu interesse em criar o evento <strong>{eventName}</strong> na plataforma PanRunner.
        </Text>
        
        <Text style={paragraph}>
          Após analisar cuidadosamente sua solicitação, precisamos informar que, infelizmente, 
          não podemos aprovar seu evento neste momento.
        </Text>
        
        {refuseReason && (
          <Section style={refuseReasonBox}>
            <Heading as="h3" style={h3Style}>
              Motivo da não aprovação:
            </Heading>
            
            <Text style={reasonText}>
              {refuseReason}
            </Text>
          </Section>
        )}
        
        <Text style={paragraph}>
          Entendemos que esta notícia pode ser desapontadora, mas queremos ajudá-lo a ter sucesso 
          em futuras solicitações. Abaixo estão algumas orientações que podem ser úteis:
        </Text>
        
        <ul style={listStyle}>
          <li style={listItemStyle}>Revise nossas <Link href={guidelinesUrl} style={link}>diretrizes para eventos</Link> para entender melhor nossos requisitos</li>
          <li style={listItemStyle}>Certifique-se de fornecer informações completas e detalhadas sobre o evento</li>
          <li style={listItemStyle}>Verifique se o banner e as imagens estão de acordo com nossas especificações</li>
          <li style={listItemStyle}>Considere eventos semelhantes bem-sucedidos na plataforma como referência</li>
        </ul>
        
        <Section style={{textAlign: 'center', margin: '30px 0', padding: '20px', backgroundColor: '#f7f7f7', borderRadius: '8px'}}>
          <Text style={{...paragraph, fontWeight: 'bold', margin: '0 0 10px 0'}}>
            Você pode reenviar uma solicitação revisada a qualquer momento!
          </Text>
          <Text style={{fontSize: '14px', color: '#666', margin: 0}}>
            Nossa equipe terá prazer em analisar sua nova submissão.
          </Text>
        </Section>
        
        <Text style={paragraph}>
          Se você tiver dúvidas específicas ou precisar de assistência para adequar seu evento às nossas diretrizes, 
          nossa equipe está à disposição para ajudar. Entre em contato através do email <Link href={`mailto:${supportEmail}`} style={link}>{supportEmail}</Link>.
        </Text>
        
        <Text style={paragraph}>
          Agradecemos sua compreensão e esperamos poder ajudá-lo a realizar seu evento em breve.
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

const refuseReasonBox = {
  margin: '20px 0',
  padding: '15px',
  border: '1px solid #e0e0e0',
  borderRadius: '5px',
  backgroundColor: '#f9f9f9',
};

const reasonText = {
  fontSize: '16px',
  lineHeight: '1.5',
  margin: '8px 0',
  fontStyle: 'italic',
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

export default EventRefuseEmail;