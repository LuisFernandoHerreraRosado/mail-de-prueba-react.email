import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";

interface VercelInviteUserEmailProps {
  username?: string;
  userImage?: string;
  invitedByUsername?: string;
  invitedByEmail?: string;
  teamName?: string;
  teamImage?: string;
  inviteLink?: string;
  inviteFromIp?: string;
  inviteFromLocation?: string;
}

const baseUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "";

export const VercelInviteUserEmail = ({
  username,
  userImage,
  invitedByUsername,
  invitedByEmail,
  teamName,
  teamImage,
  inviteLink,
  inviteFromIp,
  inviteFromLocation,
}: VercelInviteUserEmailProps) => {
  const previewText = `Join ${invitedByUsername} on Vercel`;

  return (
    <Html>
      <Tailwind>
        <Head />
        <Body className="mx-auto my-auto bg-white px-2 font-sans">
          <Preview>{previewText}</Preview>
          <Container className="mx-auto max-w-[465px] rounded border border-[#eaeaea] border-solid">
            <Section>
              <Img
                src={`${baseUrl}/static/banner-1.jpg`}
                width="auto"
                height="auto"
                alt="banner"
                className="mx-auto my-0"
              />
            </Section>
            <Heading className="mx-0 my-[40px] p-0 text-center font-normal text-[24px] text-black">
              Hola, {username}
            </Heading>
            <Text className="text-[20px] my-[40px] text-black leading-[24px] text-center">
              Ya casi completas todo el registro. <br />
              Ingresa tu código de 6 dígitos:
            </Text>
            <Section>
              <Img
                className="mx-auto my-[25px]"
                src={`${baseUrl}/static/puntuacion-1.png`}
                width="500px"
                height="auto"
                alt="puntuacion"
              />
            </Section>
            <Section>
              <div className="flex justify-center items-center bg-[#F5F5F5] w-[500px] mx-auto rounded-[12px] gap-5 py-1">
                <Img
                  className=""
                  src={`${baseUrl}/static/seguridad-1.png`}
                  width="90px"
                  height=""
                  alt="vigenica"
                />
                <Text className="text-[20px] my-[40px] text-black leading-[24px">
                  <strong>
                    Este código tiene vigencia <br />
                    hasta [xxxx].
                  </strong>
                </Text>
              </div>
            </Section>
            <Heading className="mx-0 my-0 mt-[30px] p-0 text-center font-normal text-[14px] text-black leading-none">
              <strong>
                Si no realizaste esta solicitud, ignora este mensaje.
              </strong>
            </Heading>
            <Text className="text-[12px] my-0 ext-black text-center leading-none mb-[80px]">
              No compartas este código con nadie. Este es un mensaje <br />
              automático, por favor no respondas a este correo.
            </Text>
            <section className="bg-[#00b1ff]">
              <table className="w-[75%] mx-auto">
                <tr>
                  <td colSpan={3} className="mx-auto ">
                    <Heading className="mx-0 my-0 mt-[30px] p-0 text-center font-normal text-[14px] text-black ">
                      <strong>Sip, estamos listos para ayudarte.</strong>
                    </Heading>
                    <Text className="text-[12px] my-0 ext-black text-center  mb-[10px] w-[100%]">
                      <strong>Contáctanos para resolver cualquier duda!</strong>
                    </Text>
                  </td>
                </tr>
                <tr>
                  <td className="w-[30%]">
                    <Img
                      src={`${baseUrl}/static/whatsapp-1.png`}
                      width="37px"
                      height="auto"
                      alt="banner"
                      className="mx-auto my-0"
                    />
                    <Heading className="mx-0 my-0 mt-[13px] p-0 text-center font-normal text-[14px] text-black ">
                      WhatsApp:
                    </Heading>
                    <Text className="text-[12px] my-0 ext-black text-center leading-[1.8em] mb-[20px]">
                      <strong>989-157-775</strong>
                    </Text>
                  </td>
                  <td className="w-[40%]">
                    <Img
                      src={`${baseUrl}/static/market-1.png`}
                      width="37px"
                      height="auto"
                      alt="banner"
                      className="mx-auto my-0"
                    />
                    <Heading className="mx-0 my-0 mt-[13px] p-0 text-center font-normal text-[14px] text-black">
                      Módulos de atención Sip:
                    </Heading>
                    <Text className="text-[12px] my-0 ext-black text-center leading-[1.8em] mb-[20px]">
                      <strong>plazaVea, Oechsle y Makro</strong>
                    </Text>
                  </td>
                  <td className="w-[30%]">
                    <Img
                      src={`${baseUrl}/static/phone-1.png`}
                      width="37px"
                      height="auto"
                      alt="banner"
                      className="mx-auto my-0"
                    />
                    <Heading className="mx-0 my-0 mt-[13px] p-0 text-center font-normal text-[14px] text-black ">
                      Centro de ayuda Sip:
                    </Heading>
                    <Text className="text-[12px] my-0 ext-black text-center leading-[1.8em] mb-[38px]">
                      <strong>(01) 619-4800</strong>
                    </Text>
                  </td>
                </tr>
              </table>
            </section>
            <section className="bg-[#f5f5f5] py-[25px] px-[20px]">
              <Text className="text-[8px] my-0 ext-black mx-[25px] leading-[1.5em]">
                <strong>
                  En Sip nos importa tu seguridad, por eso te informamos que:
                  <br />
                  <ul className="text-[8px] my-0 ext-black leading-[1.5em] mx-0">
                    <li>
                      Nuestros correos nunca te pedirán claves, códigos de
                      seguridad ni datos personales.
                    </li>
                    <li>
                      El (01) 619-4800 es nuestro número oficial, pero jamás te
                      llamaremos desde ahí para pedirte datos personales.
                    </li>
                    <li>
                      Nunca entregues ni devuelvas tu tarjeta: Sip no realiza
                      visitas para recogerla.
                    </li>
                    <li>
                      Si recibes un correo sospechoso, reenvíalo como adjunto a
                      alertas@sip.pe.
                    </li>
                  </ul>
                </strong>
              </Text>
            </section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

VercelInviteUserEmail.PreviewProps = {
  username: "alanturing",
  userImage: `${baseUrl}/static/vercel-user.png`,
  invitedByUsername: "Alan",
  invitedByEmail: "alan.turing@example.com",
  teamName: "Enigma",
  teamImage: `${baseUrl}/static/vercel-team.png`,
  inviteLink: "https://vercel.com/teams/invite/foo",
  inviteFromIp: "204.13.186.218",
  inviteFromLocation: "São Paulo, Brazil",
} as VercelInviteUserEmailProps;

export default VercelInviteUserEmail;
