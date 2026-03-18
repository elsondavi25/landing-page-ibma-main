import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative h-[600px] px-5">
        <div className="absolute inset-0">
          <Image
            src="https://images.adsttc.com/adbr001cdn.archdaily.net/wp-content/uploads/2012/02/1329664061_690_cruz_18_pjtpresbiterio_picture.jpg"
            alt="Igreja"
            className="w-full h-full object-cover"
            width={1920}
            height={600}
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative container h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl font-bold mb-6">
              Bem-vindo à Igreja Batista Manancial no Angelim
            </h1>
            <p className="text-xl mb-8">
              Um lugar de vida e esperança para toda a família
            </p>
            <Button size="lg" asChild className="border border-gray-700">
              <Link href="/contato">Venha nos Visitar</Link>
            </Button>
          </div>
        </div>
      </section>

          <section className="relative py-20 lg:py-32 px-5 bg-gray-50 overflow-hidden">
            <div className="relative container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
               <div className="lg:order-1 order-2">
                 <h2 className="text-sm font-semibold uppercase tracking-widest text-blue-700 mb-2">
                   A Jornada de Transformação
                 </h2>
                 <h1 className="text-4x1 md:text-5x1 font-entrabold mb-6 text-gray-900 leading-tight">
                   Conheça mais da História da IBMA
                 </h1>
                 <p className="text-lg md:text-x1 mb-10 text-gray-700">
                  Uma Igreja que transforma pessoas pregando a verdade da Palavra de Cristo, mudando a vida das pessoas e tendo o propósito adorar e louvar o verdadeiro Deus. Nossa história é marcada por compromisso, comunhão e impacto na comunidade.
                 </p>
                 <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg">
                  <Link href="/sobre">Acompanhe a Nossa História</Link>
                 </Button>
               </div>
               <div className="relative h-96 lg:h-[500px] lg:order-2 order-1 rounded-x1 shadow-2x1 overflow-hidden transform hover:scale-[1.02] transition duration-500 ease-in-out">
                 <Image
                   src="https://media.istockphoto.com/id/1462531833/pt/foto/interior-of-a-church.jpg?s=2048x2048&w=is&k=20&c=LQQWfJ5Tt0QnlS1csb5kM1dIzC-xPwN5_rciF5SxNds="
                   alt="Interior da Igreja"
                   width="981"
                   height="654"
                   className="w-full h-full object-cover object-center"
                 />
               </div>
            </div>
          </section>

      <section className="py-16 bg-muted/50 px-5">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">
            Próximos Eventos, Aniversáriantes do Mês e Versículos Bíblicos   
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <Calendar className="h-10 w-10 mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">
                  Culto de Celebração
                </h3>
                <p className="text-muted-foreground mb-4">
                  Domingo às 18h - Um tempo especial de adoração e palavra
                </p>
                <Button variant="secondary" className="w-full">
                  Saiba Mais
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <Clock className="h-10 w-10 mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">Culto de Oração</h3>
                <p className="text-muted-foreground mb-4">
                  Quarta às 19h30 - Momento de buscar a Deus em oração
                </p>
                <Button variant="secondary" className="w-full">
                  Saiba Mais
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <MapPin className="h-10 w-10 mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">Escola Bíblica</h3>
                <p className="text-muted-foreground mb-4">
                  Domingo às 9h - Aprendendo mais da Palavra de Deus
                </p>
                <Button variant="secondary" className="w-full">
                  Saiba Mais
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <MapPin className="h-10 w-10 mb-4 text-primary" />
                <h3 className="text-x1 font-semibold mb-2">
                  Encontro de Jovens
                </h3>
                <p className="text-muted-foreground mb-4">
                  Sabado às 19:30 - Celebrando com os jovens tendo palavra e
                  dinâmica em foco na Palavra de Deus
                </p>
                <Button variant="secondary" className="w-full">
                  Saiba Mais
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <MapPin className="h-10 w-10 mb-4 text-primary" />
                <h3 className="text-x1 font-semibold mb-2">
                  Encontro dos Homens
                </h3>
                <p className="text-muted-foreground mb-4">
                  Sabado às 18:30 - Venha participar do Culto de Homens para ter a comunhão com os irmãos, louvar a Deus e aprender mais da Mensagem que será ministrada
                </p>
                <Button variant="secondary" className="w-full">
                  Veja Mais
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <MapPin className="h-10 w-10 mb-4 text-primary" />
                <h3 className="text-x1 font-semibold mb-2">
                  Aniversáriantes do Mês
                </h3>
                <p className="text-muted-foreground mb-4">
                  Esteja por dentro dos aniversáriantes do Mês, para mandar as felicitações no dia de cada aniversáriante, desejar bençãos para o irmão, com a finalidade de celebrar o aniversário do irmão e demostrando que ele é acolhido mesmo com suas falhas, além de ser uma família em nome de Jesus Cristo. 
                </p>
                <ul typeof="circle">
                  <li className="w-full">Clara Louise - 01 de novembro</li>
                  <li className="w-full">Elton Jr. - 02 de novembro</li>
                  <li className="w-full">Hellem Lima - 04 de novembro</li>
                  <li className="w-full">Marinerges Pires - 05 de novembro</li>
                  <li className="w-full">Wiviane Oliveira - 06 de novembro</li>
                  <li className="w-full">Ricardo Neto e Esaú Silva - 16 de novembro</li>
                  <li className="w-full">Lucas Costa - 17 de novembro</li>
                  <li className="w-full">Demilda Lima - 18 de novembro</li>
                  <li className="w-full">Luzia Silva - 26 de novembro</li>
                </ul>
                <Button variant="secondary" className="w-full">
                  Conheça Mais
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <MapPin className="h-10 w-10 mb-4 text-primary" />
                <h3 className="text-x1 font-semibold mb-2">
                  Bom Dia
                </h3>
                <p>"Sabendo que o homem não é justificado pelas obras da lei, mas pela fé em Jesus Cristo, temos também crido em Cristo Jesus, para sermos justificados pela fé em Cristo, e não pelas obras da lei; porquanto pelas obras da lei nenhuma carne será justificada."</p>
                <h2 className="text-3x1 font-bold mb-4">
                  Gálatas 2.16
                </h2>
                <p>"E é evidente que pela lei ninguém será justificado diante de Deus, porque o justo viverá pela fé."</p>
                <h2 className="text-3x1 font-bold mb-4">
                  Gálatas 3.11
                </h2>
                <p>"Já estou crucificado com Cristo; e vivo, não mais eu, mas Cristo vive em mim; e a vida que agora vivo na carne, vivo-a pela fé do Filho de Deus, o qual me amou, e se entregou a si mesmo por mim."</p>
                <h2 className="text-3x1 font-bold mb-4">
                  Gálatas 2.20
                </h2>
                <p>"Só tu és Senhor; tu fizeste o céu, o céu dos céus, e todo o seu exército, a terra e tudo quanto nela há, os mares e tudo quanto neles há, e tu os guardas com vida a todos; e o exército dos céus te adora."</p>
                <h2 className="text-3x1 font-bold mb-4">
                  Neemias 9.6
                </h2>
                <p>"Não desprezes o dom que há em ti, o qual te foi dado por profecia, com a imposição das mãos do presbitério."</p>
                <h2 className="text-3x1 font-bold mb-4">
                  1 Timóteo 4.14
                </h2>
                <Button variant="secondary" size="lg" asChild>
                   <Link href="/sobre">Acesse para saber mais dos Vesículos Bíblicos</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h3 className="text-x1 font-semibold mb-2">
      <form>
        <label htmlFor="fnome">Nome Completo:</label>
        <input type="text" id="fnome" name="fnome" /><br></br>
        <input type="radio" id="idade" name="idade" />
        <label htmlFor="idade">Selecione a sua idade:</label>
        <label htmlFor="8-12">8 à 12</label>
        <input type="radio" id="idade" name="idade" />
        <label htmlFor="12-16">12 à 16</label>
        <input type="radio" id="idade" name="idade" />
        <label htmlFor="16-18">16 à 18</label>
        <input type="radio" id="idade" name="idade" />
        <label htmlFor="18-21">18 à 21</label>
        <input type="radio" id="idade" name="idade" />
        <label htmlFor="21-24">21 à 24</label>
        <input type="radio" id="idade" name="idade" />
        <label htmlFor="35">35</label>
        <input type="radio" id="idade" name="idade" />
        <label htmlFor="40">40</label>
        <input type="radio" id="idade" name="idade" />
        <label htmlFor="51">51</label>
        <input type="radio" id="idade" name="idade" />
        <label htmlFor="60">60</label>
        <label htmlFor="sexo">Escolha o seu sexo:</label>
        <select name="sexo" id="sexo">
          <option value="masculino">Masculino</option>
          <option value="feminino">Feminino</option>
          <option value="não-binário">Não-Binário</option>
          <option value="transgênero">Transgênero</option>
        </select>
        <input type="checkbox" id="estadocivil" name="estadocivil" value="solteiro" />
        <label htmlFor="estadocivil">Solteiro</label><br></br>
        <input type="checkbox" id="estadocivil" name="estadocivil" value="divorciado" />
        <label htmlFor="estadocivil">Divorciado</label><br></br>
        <input type="checkbox" id="estadocivil" name="estadocivil" value="casado" />
        <label htmlFor="estadocivil">Casado</label><br></br>
        <input type="checkbox" id="estadocivil" name="estadocivil" value="separado" />
        <label htmlFor="estadocivil">Separado</label><br></br>
        <input type="checkbox" id="estadocivil" name="estadocivil" value="viúvo" />
        <label htmlFor="estadocivil">Viúvo</label><br></br>
      </form>
          </h3>
        </div>
      </section>
      
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3x1 font-bold mb-4">
            Conheça mais da História da Igreja Batista Manancial no Angelim
          </h2>
          <p className="text-x1 mb-8 max-w-2x1 mx-auto">
            Tudo começou em uma sala comercial sendo alugada na Avenida Jerônimo de Albuquerque no ano de 2004, os primeiros cultos foram realizados nessa sala pelo Pastor Isaias e depois de alguns meses com pesquisas feitas com o intuito de encontrar o terreno para construção da Igreja Batista Manancial no Angelim. Foi encontrado o terreno ficando localizado no bairro angelim na avenida C, número 6, onde foi construido o templo com a ajuda dos Irmãos da igreja, americanos que vieram de fora com a intenção de ajudar trazendo bancos para a IBMA, além das outras estruturas como a (Nave, Presbitério e Púlpito) na edificação da igreja e desde lá para cá tem o objetivo de ser uma agência de Salvação para as pessoas do bairro pregando o evangelho de Cristo, com a identidade de ser acolhedora recebendo os visitantes para conhecer o único Deus e aceita-lo como senhor e salvador das suas vidas. 
          </p>
          <Button variant="secondary" size="lg" asChild>
            <Link href="/sobre">Acompanhe a História da Igreja</Link>
          </Button>
        </div>
      </section>
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3x1 font-bold mb-4">
            Descubra mais sobre as programações da Nossa Igreja
          </h2>
          <p className="text-x1 mb-8 max-w-2x1 mx-auto">
            Visite a nossa igreja para você ter o arrependimento verdadeiro em
            Jesus Cristo, a renovação do Espirito Santo de Deus em sua vida e
            participar de evangelismos na comunidade, tendo um manancial no
            Angelim para pregar as boas novas do Salvador!
          </p>
          <Button variant="secondary" size="lg" asChild>
            <Link href="/sobre">Conheça mais das Programações</Link>
          </Button>
        </div>
      </section>
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            Faça Parte da Nossa Família
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Venha conhecer nossa igreja e fazer parte desta família. Temos um
            lugar especial para você!
          </p>
          <Button variant="secondary" size="lg" asChild>
            <Link href="/contato">Entre em Contato</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
