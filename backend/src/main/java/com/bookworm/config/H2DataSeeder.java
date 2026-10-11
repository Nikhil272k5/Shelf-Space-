package com.bookworm.config;

import com.bookworm.catalog.entity.Author;
import com.bookworm.catalog.entity.Book;
import com.bookworm.catalog.entity.Category;
import com.bookworm.catalog.entity.Publisher;
import com.bookworm.catalog.repository.AuthorRepository;
import com.bookworm.catalog.repository.BookRepository;
import com.bookworm.catalog.repository.CategoryRepository;
import com.bookworm.catalog.repository.PublisherRepository;
import com.bookworm.member.entity.Address;
import com.bookworm.member.entity.User;
import com.bookworm.member.repository.AddressRepository;
import com.bookworm.member.repository.UserRepository;
import com.bookworm.order.entity.Coupon;
import com.bookworm.order.entity.Order;
import com.bookworm.order.entity.OrderItem;
import com.bookworm.order.repository.CouponRepository;
import com.bookworm.order.repository.OrderRepository;
import com.bookworm.payment.entity.Payment;
import com.bookworm.payment.repository.PaymentRepository;
import com.bookworm.shipping.entity.Shipment;
import com.bookworm.shipping.entity.ShippingRate;
import com.bookworm.shipping.repository.ShipmentRepository;
import com.bookworm.shipping.repository.ShippingRateRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.core.io.ClassPathResource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.io.InputStream;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;

@Component
@Profile("h2")
@RequiredArgsConstructor
@Slf4j
public class H2DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final PublisherRepository publisherRepository;
    private final AuthorRepository authorRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final AddressRepository addressRepository;
    private final CouponRepository couponRepository;
    private final ShippingRateRepository shippingRateRepository;
    private final OrderRepository orderRepository;
    private final PaymentRepository paymentRepository;
    private final ShipmentRepository shipmentRepository;
    private final PasswordEncoder passwordEncoder;
    private final ObjectMapper objectMapper;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        log.info("Seeding data for H2 in-memory database...");

        // 1. Categories
        Category fiction = new Category();
        fiction.setName("Fiction");
        fiction.setSlug("fiction");
        fiction.setSortOrder(0);
        fiction = categoryRepository.save(fiction);

        Category nonFiction = new Category();
        nonFiction.setName("Non-Fiction");
        nonFiction.setSlug("non-fiction");
        nonFiction.setSortOrder(1);
        nonFiction = categoryRepository.save(nonFiction);

        String[][] subCats = {
            {"Romance", "romance", "fiction", "1"},
            {"Mystery", "mystery", "fiction", "2"},
            {"Science Fiction", "science-fiction", "fiction", "3"},
            {"Fantasy", "fantasy", "fiction", "4"},
            {"Historical", "historical", "fiction", "5"},
            {"Children's", "childrens", "fiction", "11"},
            {"Young Adult", "young-adult", "fiction", "12"},
            {"Comics & Graphic Novels", "comics-graphic-novels", "fiction", "13"},
            {"Poetry", "poetry", "fiction", "14"},
            {"Drama", "drama", "fiction", "15"},
            {"Biography", "biography", "non-fiction", "6"},
            {"Self Help", "self-help", "non-fiction", "7"},
            {"Memoir", "memoir", "non-fiction", "8"},
            {"Travel", "travel", "non-fiction", "9"},
            {"Cooking", "cooking", "non-fiction", "10"},
            {"Science", "science", "non-fiction", "16"},
            {"Philosophy", "philosophy", "non-fiction", "17"},
            {"Religion", "religion", "non-fiction", "18"},
            {"Language Learning", "language-learning", "non-fiction", "19"},
            {"Thriller", "thriller", "fiction", "20"},
            {"Horror", "horror", "fiction", "21"},
            {"Love", "love", "fiction", "22"}
        };

        Map<String, Category> categoryMap = new HashMap<>();
        categoryMap.put("fiction", fiction);
        categoryMap.put("non-fiction", nonFiction);

        for (String[] sc : subCats) {
            Category parent = sc[2].equals("fiction") ? fiction : nonFiction;
            Category cat = new Category();
            cat.setName(sc[0]);
            cat.setSlug(sc[1]);
            cat.setParent(parent);
            cat.setSortOrder(Integer.parseInt(sc[3]));
            cat = categoryRepository.save(cat);
            categoryMap.put(sc[1], cat);
            categoryMap.put(sc[0].toLowerCase(), cat);
        }

        // 2. Publishers
        String[] pubNames = {
            "ABC Publishers", "Penguin Random House India", "HarperCollins India",
            "Rupa Publications", "Westland Books", "Juggernaut Books",
            "Bloomsbury India", "Fingerprint Publishing"
        };
        Map<String, Publisher> pubMap = new HashMap<>();
        for (String p : pubNames) {
            Publisher pub = new Publisher();
            pub.setName(p);
            pub = publisherRepository.save(pub);
            pubMap.put(p, pub);
        }

        // 3. Authors
        InputStream authorsIs = new ClassPathResource("data/seed/authors.json").getInputStream();
        List<AuthorSeed> authorSeeds = objectMapper.readValue(authorsIs, new TypeReference<>() {});
        Map<String, Author> authorMap = new HashMap<>();
        for (AuthorSeed as : authorSeeds) {
            Author author = new Author();
            author.setName(as.getName());
            author.setSlug(as.getSlug());
            author.setBio(as.getBio());
            author.setPhotoUrl(as.getPhotoUrl());
            author.setCity(as.getCity());
            author = authorRepository.save(author);
            authorMap.put(as.getSlug(), author);
        }

        // 4. Books
        InputStream booksIs = new ClassPathResource("data/seed/books.json").getInputStream();
        List<BookSeed> bookSeeds = objectMapper.readValue(booksIs, new TypeReference<>() {});
        Map<String, Book> bookMap = new HashMap<>();
        for (BookSeed bs : bookSeeds) {
            Book book = new Book();
            book.setTitle(bs.getTitle());
            book.setSlug(bs.getSlug());
            book.setAuthor(authorMap.get(bs.getAuthorSlug()));
            book.setPublisher(pubMap.get(bs.getPublisherName()));
            book.setDescription(bs.getDescription());
            book.setLongDescription(bs.getLongDescription());
            book.setPullQuote(bs.getPullQuote());
            book.setIsbn(bs.getIsbn());
            book.setLanguage(bs.getLanguage());
            book.setFormat(Book.Format.valueOf(bs.getFormat()));
            book.setPrice(bs.getPrice());
            book.setMrp(bs.getMrp());
            book.setCoverImageUrl(bs.getCoverImageUrl());
            book.setAccentColour(bs.getAccentColour());
            book.setStockQuantity(bs.getStockQuantity());
            book.setCopiesSold(bs.getCopiesSold());
            book.setAverageRating(BigDecimal.valueOf(bs.getAverageRating()));
            book.setPublishedDate(LocalDate.parse(bs.getPublishedDate()));

            Set<Category> cats = new HashSet<>();
            if (bs.getCategoryNames() != null) {
                for (String cName : bs.getCategoryNames()) {
                    Category c = categoryMap.get(cName.toLowerCase());
                    if (c != null) cats.add(c);
                }
            }
            book.setCategories(cats);
            book = bookRepository.save(book);
            bookMap.put(bs.getSlug(), book);
        }

        // 5. Users
        InputStream usersIs = new ClassPathResource("data/seed/users.json").getInputStream();
        List<UserSeed> userSeeds = objectMapper.readValue(usersIs, new TypeReference<>() {});
        for (UserSeed us : userSeeds) {
            User user = new User();
            user.setEmail(us.getEmail());
            user.setPasswordHash(passwordEncoder.encode(us.getPassword()));
            user.setFirstName(us.getFirstName());
            user.setLastName(us.getLastName());
            user.setPhone(us.getPhone());
            user.setRole(User.Role.valueOf(us.getRole()));
            user.setGiftPoints(us.getGiftPoints());
            user.setActive(true);
            user = userRepository.save(user);

            if ("priya@example.com".equals(user.getEmail())) {
                Address addr = new Address();
                addr.setUser(user);
                addr.setLine1("Flat 402, Palm Meadows");
                addr.setLine2("Whitefield Road");
                addr.setCity("Bengaluru");
                addr.setState("Karnataka");
                addr.setPin("560066");
                addr.setCountry("India");
                addr.setDefaultAddress(true);
                addr.setLabel("Home");
                addressRepository.save(addr);
            }
        }

        // 6. Coupons
        Coupon c1 = new Coupon();
        c1.setCode("WELCOME100");
        c1.setType(Coupon.Type.FLAT);
        c1.setValue(new BigDecimal("100.00"));
        c1.setMinOrderValue(new BigDecimal("500.00"));
        c1.setValidFrom(LocalDate.now().minusDays(10));
        c1.setValidTo(LocalDate.now().plusDays(365));
        c1.setUsageLimit(1000);
        c1.setTimesUsed(0);
        couponRepository.save(c1);

        Coupon c2 = new Coupon();
        c2.setCode("BOOKWORM15");
        c2.setType(Coupon.Type.PERCENT);
        c2.setValue(new BigDecimal("15.00"));
        c2.setMaxDiscount(new BigDecimal("150.00"));
        c2.setMinOrderValue(new BigDecimal("300.00"));
        c2.setValidFrom(LocalDate.now().minusDays(10));
        c2.setValidTo(LocalDate.now().plusDays(365));
        c2.setUsageLimit(500);
        c2.setTimesUsed(0);
        couponRepository.save(c2);

        // 7. Shipping Rates
        ShippingRate sr1 = new ShippingRate();
        sr1.setPinPrefix("560");
        sr1.setBaseRate(new BigDecimal("0.00"));
        sr1.setFreeAboveAmount(new BigDecimal("300.00"));
        sr1.setEtaDays(2);
        sr1.setDefaultRate(true);
        shippingRateRepository.save(sr1);

        ShippingRate sr2 = new ShippingRate();
        sr2.setPinPrefix("110");
        sr2.setBaseRate(new BigDecimal("40.00"));
        sr2.setFreeAboveAmount(new BigDecimal("500.00"));
        sr2.setEtaDays(3);
        sr2.setDefaultRate(false);
        shippingRateRepository.save(sr2);

        // 8. Pre-seed Orders for users
        User priya = userRepository.findByEmail("priya@example.com").orElse(null);
        if (priya != null) {
            Address priyaAddr = addressRepository.findFirstByUserAndDefaultAddressTrue(priya).orElse(null);
            Book book1 = bookMap.get("the-art-of-focus");
            Book book2 = bookMap.get("the-midnight-hour");
            Book book3 = bookMap.get("beneath-the-stars");

            if (priyaAddr != null && book1 != null && book2 != null) {
                // Order 1: DELIVERED
                Order o1 = new Order();
                o1.setOrderNumber("BW-2026-000001");
                o1.setUser(priya);
                o1.setAddress(priyaAddr);
                o1.setShippingName(priya.getFirstName() + " " + priya.getLastName());
                o1.setShippingLine1(priyaAddr.getLine1());
                o1.setShippingCity(priyaAddr.getCity());
                o1.setShippingState(priyaAddr.getState());
                o1.setShippingPin(priyaAddr.getPin());
                o1.setShippingCountry(priyaAddr.getCountry());
                o1.setStatus(Order.Status.DELIVERED);
                o1.setSubtotal(book1.getPrice());
                o1.setDiscount(BigDecimal.ZERO);
                o1.setTax(book1.getPrice().multiply(new BigDecimal("0.1236")).setScale(2, java.math.RoundingMode.HALF_UP));
                o1.setDeliveryCharge(BigDecimal.ZERO);
                o1.setTotalAmount(o1.getSubtotal().add(o1.getTax()));
                o1.setIdempotencyKey(UUID.randomUUID().toString());
                o1.setPlacedAt(java.time.OffsetDateTime.now().minusDays(15));
                o1.setCancellableUntil(java.time.OffsetDateTime.now().minusDays(13));

                OrderItem item1 = new OrderItem();
                item1.setBook(book1);
                item1.setTitleSnapshot(book1.getTitle());
                item1.setQuantity(1);
                item1.setUnitPrice(book1.getPrice());
                item1.setLineTotal(book1.getPrice());
                o1.getItems().add(item1);
                item1.setOrder(o1);
                o1 = orderRepository.save(o1);

                Payment p1 = new Payment();
                p1.setOrder(o1);
                p1.setMethod(Payment.Method.CREDIT_CARD);
                p1.setStatus(Payment.Status.SUCCESS);
                p1.setAmount(o1.getTotalAmount());
                p1.setCardLast4("0001");
                p1.setMaskedReference("XXXX-XXXX-XXXX-0001");
                p1.setTransactionReference("TXN-" + System.currentTimeMillis() + "-1");
                p1.setIdempotencyKey(UUID.randomUUID().toString());
                paymentRepository.save(p1);

                Shipment s1 = new Shipment();
                s1.setOrder(o1);
                s1.setCourierName("BlueDart Express");
                s1.setTrackingNumber("BD-5600-987654");
                s1.setStatus(Shipment.Status.DELIVERED);
                s1.setShippedAt(java.time.OffsetDateTime.now().minusDays(14));
                s1.setDeliveredAt(java.time.OffsetDateTime.now().minusDays(12));
                shipmentRepository.save(s1);

                // Order 2: IN_TRANSIT / SHIPPED
                Order o2 = new Order();
                o2.setOrderNumber("BW-2026-000002");
                o2.setUser(priya);
                o2.setAddress(priyaAddr);
                o2.setShippingName(priya.getFirstName() + " " + priya.getLastName());
                o2.setShippingLine1(priyaAddr.getLine1());
                o2.setShippingCity(priyaAddr.getCity());
                o2.setShippingState(priyaAddr.getState());
                o2.setShippingPin(priyaAddr.getPin());
                o2.setShippingCountry(priyaAddr.getCountry());
                o2.setStatus(Order.Status.SHIPPED);
                o2.setSubtotal(book2.getPrice());
                o2.setDiscount(BigDecimal.ZERO);
                o2.setTax(book2.getPrice().multiply(new BigDecimal("0.1236")).setScale(2, java.math.RoundingMode.HALF_UP));
                o2.setDeliveryCharge(BigDecimal.ZERO);
                o2.setTotalAmount(o2.getSubtotal().add(o2.getTax()));
                o2.setIdempotencyKey(UUID.randomUUID().toString());
                o2.setPlacedAt(java.time.OffsetDateTime.now().minusDays(2));
                o2.setCancellableUntil(java.time.OffsetDateTime.now().plusDays(1));

                OrderItem item2 = new OrderItem();
                item2.setBook(book2);
                item2.setTitleSnapshot(book2.getTitle());
                item2.setQuantity(1);
                item2.setUnitPrice(book2.getPrice());
                item2.setLineTotal(book2.getPrice());
                o2.getItems().add(item2);
                item2.setOrder(o2);
                o2 = orderRepository.save(o2);

                Payment p2 = new Payment();
                p2.setOrder(o2);
                p2.setMethod(Payment.Method.UPI);
                p2.setStatus(Payment.Status.SUCCESS);
                p2.setAmount(o2.getTotalAmount());
                p2.setMaskedReference("priya@okhdfcbank");
                p2.setTransactionReference("TXN-" + System.currentTimeMillis() + "-2");
                p2.setIdempotencyKey(UUID.randomUUID().toString());
                paymentRepository.save(p2);

                Shipment s2 = new Shipment();
                s2.setOrder(o2);
                s2.setCourierName("Delhivery Logistics");
                s2.setTrackingNumber("DLV-5600-112233");
                s2.setStatus(Shipment.Status.IN_TRANSIT);
                s2.setShippedAt(java.time.OffsetDateTime.now().minusDays(1));
                s2.setExpectedDeliveryDate(LocalDate.now().plusDays(2));
                shipmentRepository.save(s2);
            }
        }

        log.info("H2 database seeded successfully!");
    }

    @Data
    private static class AuthorSeed {
        private String name;
        private String slug;
        private String bio;
        private String photoUrl;
        private String city;
    }

    @Data
    private static class BookSeed {
        private String title;
        private String slug;
        private String authorSlug;
        private String publisherName;
        private List<String> categoryNames;
        private String description;
        private String longDescription;
        private String pullQuote;
        private String isbn;
        private String language;
        private String format;
        private BigDecimal price;
        private BigDecimal mrp;
        private String coverImageUrl;
        private String accentColour;
        private Integer stockQuantity;
        private Integer copiesSold;
        private Float averageRating;
        private String publishedDate;
    }

    @Data
    private static class UserSeed {
        private String email;
        private String password;
        private String firstName;
        private String lastName;
        private String phone;
        private String role;
        private Integer giftPoints;
    }
}
