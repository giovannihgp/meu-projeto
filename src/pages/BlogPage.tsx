import Card from "../components/card";
import Text from "../components/text";

export default function PageBlog() {

  return (
    <div className="min-h-screen bg-gray-100 p-8 mt-39">
        <Card className="p-9 max-w-3xl">
            <Text as="h1" className="text-center text-3xl font-semibold mb-4 text-gray-800">
                Blog automotivo
            </Text>
            <Text as="p">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. In porttitor vitae mauris ut malesuada. Nunc egestas ut ex et rhoncus. Etiam blandit cursus elit eget vehicula. Curabitur ultricies turpis neque, ut sollicitudin arcu feugiat ac. Cras aliquam eu magna ac efficitur. Cras sed est non tellus finibus tristique posuere et turpis. Ut tempor ante at est malesuada rutrum. Duis eros dui, porttitor ut mi id, interdum sodales est. Etiam scelerisque tortor et maximus imperdiet. Maecenas consectetur ex vel arcu dignissim, nec gravida elit fermentum. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Pellentesque dictum, enim tincidunt consequat posuere, lectus justo vulputate nulla, vitae eleifend libero magna venenatis leo. Suspendisse suscipit massa non dolor egestas convallis. Integer a consectetur quam, a elementum felis. Praesent sodales odio quis quam molestie, iaculis placerat dui lobortis.
            </Text>
            <Text as="p" className="pt-5">
                Aenean condimentum feugiat ipsum, ut fringilla sem volutpat nec. Nunc vitae dolor dignissim augue dignissim pretium nec sit amet felis. Nullam id massa id lectus sodales aliquam. Aenean viverra tellus sit amet placerat euismod. Praesent tristique finibus lectus a tristique. In mi tortor, condimentum ut nulla vitae, eleifend congue sem. Nam sit amet odio in felis efficitur luctus ultricies non mauris. Pellentesque vulputate dapibus velit et bibendum. Etiam ornare, quam sed congue mattis, lorem augue consequat dui, a cursus dui quam ut risus. Praesent mauris augue, pretium quis augue sed, blandit bibendum ipsum. Nulla pretium interdum purus non dignissim. Vestibulum dui tortor, sollicitudin nec laoreet vel, iaculis vel augue
            </Text>
        </Card>
    </div>
  );
}
